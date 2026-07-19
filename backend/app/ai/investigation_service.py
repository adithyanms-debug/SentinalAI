"""
Investigation Service — Generate comprehensive investigation briefs.

Combines multiple AI capabilities:
1. FIR Summarization
2. Similar Case Retrieval
3. Pattern Analysis
4. Investigation Lead Generation
"""

import logging
from uuid import UUID

from sqlalchemy.orm import Session

from app.ai.llm_client import generate_text
from app.ai.similar_case_service import find_similar_cases, generate_case_comparison
from app.ai.summarization_service import summarize_fir
from app.models.crime_case import CrimeCase
from app.models.fir import FIR
from app.repositories.ai_repository import get_repeat_offenders

logger = logging.getLogger(__name__)


def generate_investigation_brief(db: Session, case_id: UUID) -> dict:
    """Generate a comprehensive AI investigation brief for a case.

    Pipeline:
    1. Fetch case details and all associated FIRs
    2. Summarize each FIR
    3. Find similar historical cases
    4. Analyze crime patterns across similar cases
    5. Check for repeat offenders
    6. Generate investigation leads and conclusion

    Args:
        db: Database session.
        case_id: UUID of the case.

    Returns:
        Comprehensive investigation brief dict.
    """
    # Step 1: Fetch case and FIRs
    case = db.query(CrimeCase).filter(CrimeCase.id == case_id).first()
    if not case:
        raise ValueError(f"Case with id {case_id} not found.")

    firs = db.query(FIR).filter(FIR.crime_case_id == case_id).all()

    # Step 2: Summarize FIRs
    fir_summaries = []
    for fir in firs:
        try:
            summary = summarize_fir(fir.fir_text)
            fir_summaries.append(summary)
        except Exception as e:
            logger.error("Failed to summarize FIR %s: %s", fir.id, e)
            fir_summaries.append({"crime_summary": fir.fir_text[:500]})

    # Combined summary text
    current_summary = " ".join(
        s.get("crime_summary", "") for s in fir_summaries
    ) or case.description

    # Step 3: Find similar cases
    try:
        similar_result = find_similar_cases(db, case_id, top_k=5)
        similar_cases = similar_result.get("similar_cases", [])
    except Exception as e:
        logger.warning("Similar case search failed: %s", e)
        similar_cases = []

    # Step 4: Pattern analysis
    try:
        pattern_analysis = generate_case_comparison(current_summary, similar_cases)
    except Exception as e:
        logger.warning("Pattern analysis failed: %s", e)
        pattern_analysis = "Pattern analysis unavailable."

    # Step 5: District trends
    from sqlalchemy import func
    district_count = (
        db.query(func.count(CrimeCase.id))
        .filter(CrimeCase.district == case.district)
        .scalar()
        or 0
    )
    district_type_count = (
        db.query(func.count(CrimeCase.id))
        .filter(
            CrimeCase.district == case.district,
            CrimeCase.crime_type == case.crime_type,
        )
        .scalar()
        or 0
    )

    district_trends = (
        f"District '{case.district}' has {district_count} total cases, "
        f"of which {district_type_count} are '{case.crime_type}' cases."
    )

    # Step 6: Repeat offenders
    offenders = get_repeat_offenders(db, min_cases=2)
    repeat_info = "No repeat offenders linked to this case area."
    if offenders:
        relevant = [o for o in offenders if any(
            case.case_number in c for c in o.get("cases", [])
        )]
        if relevant:
            repeat_info = "; ".join(
                f"{o['name']} (risk: {o.get('risk_level', 'N/A')}, "
                f"{o['case_count']} cases)"
                for o in relevant
            )
        else:
            repeat_info = (
                f"{len(offenders)} repeat offenders detected in the system, "
                f"but none directly linked to this case."
            )

    # Step 7: Generate investigation leads and conclusion
    brief_prompt = f"""Generate an investigation brief for the following case:

CASE: {case.case_number} - {case.title}
TYPE: {case.crime_type}
STATUS: {case.status}
DISTRICT: {case.district}

FIR SUMMARY:
{current_summary}

SIMILAR CASES:
{chr(10).join(f"- {sc.get('case_number', 'N/A')}: {sc.get('summary', 'N/A')}" for sc in similar_cases) or "None found"}

PATTERN ANALYSIS:
{pattern_analysis}

DISTRICT CONTEXT:
{district_trends}

REPEAT OFFENDERS:
{repeat_info}

Generate:
1. A list of 5-7 specific investigation leads (actionable next steps)
2. An AI conclusion summarizing the investigation direction"""

    conclusion_result = generate_text(
        prompt=brief_prompt,
        system_instruction=(
            "You are a senior investigation officer generating a formal "
            "investigation brief. Be specific, actionable, and thorough."
        ),
        model=None,  # Uses flash for speed
    )

    # Parse leads from the conclusion (best effort)
    leads = []
    for line in conclusion_result.split("\n"):
        line = line.strip()
        if line and (line[0].isdigit() or line.startswith("-") or line.startswith("•")):
            # Clean up the lead text
            clean = line.lstrip("0123456789.-•) ").strip()
            if clean and len(clean) > 10:
                leads.append(clean)
    if not leads:
        leads = ["Review CCTV footage from nearby locations",
                 "Interview witnesses in the area",
                 "Cross-reference with similar historical cases",
                 "Check for repeat offender connections",
                 "Coordinate with neighboring police stations"]

    # Step 8: Similar case analysis text
    similar_analysis = "No similar cases available for analysis."
    if similar_cases:
        similar_analysis = "\n".join(
            f"- {sc['case_number']} ({sc['crime_type']}, "
            f"{sc['district']}): similarity {sc['similarity_score']:.2f}"
            for sc in similar_cases
        )

    return {
        "case_id": case_id,
        "case_number": case.case_number,
        "current_fir_summary": current_summary,
        "similar_case_analysis": similar_analysis,
        "common_crime_patterns": pattern_analysis,
        "district_trends": district_trends,
        "investigation_leads": leads[:7],
        "repeat_offender_info": repeat_info,
        "ai_conclusion": conclusion_result,
    }
