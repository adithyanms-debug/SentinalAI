"""
Dashboard AI Service — AI-powered insights for crime dashboards.

Features:
- Dashboard narrative summary generation
- Crime trend analysis with explanations
- Hotspot intelligence
- Repeat offender detection + analysis
"""

import logging
from datetime import datetime, timezone

from sqlalchemy import func
from sqlalchemy.orm import Session

from app.ai.llm_client import generate_structured, generate_text
from app.models.case_criminal_map import CaseCriminalMap
from app.models.crime_case import CrimeCase
from app.models.criminal import Criminal
from app.repositories.ai_repository import get_repeat_offenders

logger = logging.getLogger(__name__)


# ---------------------------------------------------------------------------
# Dashboard Insights
# ---------------------------------------------------------------------------


def generate_dashboard_insights(db: Session) -> dict:
    """Generate AI narrative summary from dashboard data.

    Returns:
        Dict with insight text and timestamp.
    """
    # Gather data
    total_cases = db.query(func.count(CrimeCase.id)).scalar() or 0

    by_status = (
        db.query(CrimeCase.status, func.count(CrimeCase.id))
        .group_by(CrimeCase.status)
        .all()
    )

    by_type = (
        db.query(CrimeCase.crime_type, func.count(CrimeCase.id))
        .group_by(CrimeCase.crime_type)
        .order_by(func.count(CrimeCase.id).desc())
        .all()
    )

    by_district = (
        db.query(CrimeCase.district, func.count(CrimeCase.id))
        .group_by(CrimeCase.district)
        .order_by(func.count(CrimeCase.id).desc())
        .all()
    )

    # Monthly trend
    month_bucket = func.date_trunc("month", CrimeCase.incident_date).label("month")
    monthly = (
        db.query(month_bucket, func.count(CrimeCase.id))
        .group_by(month_bucket)
        .order_by(month_bucket)
        .all()
    )

    data_text = f"""CRIME DASHBOARD DATA:
Total Cases: {total_cases}

By Status:
{chr(10).join(f'  - {s[0]}: {s[1]} cases' for s in by_status)}

By Crime Type:
{chr(10).join(f'  - {t[0]}: {t[1]} cases' for t in by_type)}

By District:
{chr(10).join(f'  - {d[0]}: {d[1]} cases' for d in by_district)}

Monthly Trend:
{chr(10).join(f'  - {m[0].strftime("%Y-%m") if m[0] else "Unknown"}: {m[1]} cases' for m in monthly)}
"""

    prompt = f"""Analyze the following crime dashboard data and generate a concise,
insightful narrative summary for law enforcement leadership.

{data_text}

Generate a 3-5 paragraph summary covering:
1. Overall crime situation overview
2. Most significant trends (increasing/decreasing crime types)
3. District-wise highlights
4. Actionable recommendations"""

    insight = generate_text(
        prompt=prompt,
        system_instruction=(
            "You are a senior crime intelligence analyst generating briefings "
            "for police leadership. Be concise, data-driven, and actionable."
        ),
    )

    return {
        "insight": insight,
        "generated_at": datetime.now(timezone.utc),
    }


# ---------------------------------------------------------------------------
# Crime Trend Analysis
# ---------------------------------------------------------------------------

_TREND_SCHEMA = {
    "type": "object",
    "properties": {
        "trends": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "trend": {"type": "string"},
                    "explanation": {"type": "string"},
                },
                "required": ["trend", "explanation"],
            },
        },
        "overall_summary": {"type": "string"},
    },
    "required": ["trends", "overall_summary"],
}


def analyze_crime_trends(db: Session) -> dict:
    """Analyze crime statistics and explain trends.

    Returns:
        Dict with trends list and overall_summary.
    """
    # Gather trend data
    by_type = (
        db.query(CrimeCase.crime_type, func.count(CrimeCase.id))
        .group_by(CrimeCase.crime_type)
        .order_by(func.count(CrimeCase.id).desc())
        .all()
    )

    by_district = (
        db.query(CrimeCase.district, func.count(CrimeCase.id))
        .group_by(CrimeCase.district)
        .order_by(func.count(CrimeCase.id).desc())
        .all()
    )

    month_bucket = func.date_trunc("month", CrimeCase.incident_date).label("month")
    monthly = (
        db.query(month_bucket, func.count(CrimeCase.id))
        .group_by(month_bucket)
        .order_by(month_bucket)
        .all()
    )

    by_status = (
        db.query(CrimeCase.status, func.count(CrimeCase.id))
        .group_by(CrimeCase.status)
        .all()
    )

    data_text = f"""CRIME DATA:
By Crime Type: {', '.join(f'{t[0]}={t[1]}' for t in by_type)}
By District: {', '.join(f'{d[0]}={d[1]}' for d in by_district)}
By Status: {', '.join(f'{s[0]}={s[1]}' for s in by_status)}
Monthly Trend: {', '.join(f'{m[0].strftime("%Y-%m") if m[0] else "N/A"}={m[1]}' for m in monthly)}
"""

    prompt = f"""Analyze the following crime data and identify key trends.

{data_text}

For each trend, provide:
1. A clear trend statement (e.g., "Theft cases increased by 24%")
2. A brief explanation of possible reasons and implications

Also provide an overall summary."""

    result = generate_structured(
        prompt=prompt,
        response_schema=_TREND_SCHEMA,
        system_instruction=(
            "You are a crime statistics analyst. Identify meaningful trends "
            "and provide data-driven explanations."
        ),
    )

    result["generated_at"] = datetime.now(timezone.utc)
    return result


# ---------------------------------------------------------------------------
# Hotspot Intelligence
# ---------------------------------------------------------------------------


def generate_hotspot_intelligence(db: Session, district: str | None = None) -> dict:
    """Generate AI explanations for crime hotspots.

    Args:
        db: Database session.
        district: Optional district to focus on.

    Returns:
        Dict with hotspot insights.
    """
    query = db.query(
        CrimeCase.district,
        CrimeCase.crime_type,
        func.count(CrimeCase.id).label("count"),
    ).group_by(CrimeCase.district, CrimeCase.crime_type)

    if district:
        query = query.filter(CrimeCase.district.ilike(f"%{district}%"))

    hotspot_data = query.order_by(func.count(CrimeCase.id).desc()).all()

    if not hotspot_data:
        return {
            "insights": [],
            "generated_at": datetime.now(timezone.utc),
        }

    data_text = "\n".join(
        f"  - {h[0]} / {h[1]}: {h[2]} cases" for h in hotspot_data
    )

    prompt = f"""Analyze the following crime distribution by district and crime type:

{data_text}

For each notable hotspot, explain:
1. Why this area might be a hotspot
2. Most common crime types in the area
3. Possible contributing factors
4. Recommended patrol/investigation focus areas"""

    analysis = generate_text(
        prompt=prompt,
        system_instruction=(
            "You are a crime geography analyst. Provide insightful, "
            "actionable hotspot intelligence for police deployment."
        ),
    )

    return {
        "insights": [
            {
                "district": h[0],
                "crime_type": h[1],
                "case_count": h[2],
            }
            for h in hotspot_data[:10]
        ],
        "analysis": analysis,
        "generated_at": datetime.now(timezone.utc),
    }


# ---------------------------------------------------------------------------
# Repeat Offender Detection
# ---------------------------------------------------------------------------


def detect_repeat_offenders(db: Session) -> dict:
    """Detect repeat offenders and generate AI analysis.

    Returns:
        Dict with offenders list and AI analysis.
    """
    offenders = get_repeat_offenders(db, min_cases=2)

    if not offenders:
        return {
            "offenders": [],
            "ai_analysis": "No repeat offenders detected in the current dataset.",
        }

    offender_text = "\n".join(
        f"  - {o['name']} (alias: {o.get('alias', 'N/A')}, "
        f"risk: {o.get('risk_level', 'N/A')}): "
        f"{o['case_count']} cases ({', '.join(o['cases'])})"
        for o in offenders
    )

    prompt = f"""Analyze the following repeat offenders detected across multiple crime cases:

{offender_text}

Provide:
1. Risk assessment for each offender
2. Patterns in their criminal activity
3. Recommendations for surveillance or investigation priority
4. Any potential connections between offenders"""

    analysis = generate_text(
        prompt=prompt,
        system_instruction=(
            "You are a criminal intelligence analyst. Assess repeat offender "
            "risks and provide actionable recommendations."
        ),
    )

    return {
        "offenders": offenders,
        "ai_analysis": analysis,
    }
