"""
Copilot Tools — LangGraph tool functions for the Investigation Copilot.

Each tool is a standalone function that takes a natural language instruction
and a database session, and returns a result string for the LLM to interpret.
"""

import json
import logging
from uuid import UUID

from sqlalchemy.orm import Session

from app.ai.dashboard_ai_service import (
    detect_repeat_offenders,
    generate_dashboard_insights,
)
from app.ai.embedding_service import search_similar_firs
from app.ai.nl_query_service import process_natural_language_query
from app.ai.summarization_service import summarize_fir
from app.models.fir import FIR

logger = logging.getLogger(__name__)


def query_database_tool(db: Session, query: str) -> str:
    """Query the crime database using natural language.

    Args:
        db: Database session.
        query: Natural language query about crime data.

    Returns:
        Formatted string with SQL results and summary.
    """
    try:
        result = process_natural_language_query(db, query)
        output = f"SQL: {result['generated_sql']}\n"
        output += f"Results: {result['row_count']} rows\n"
        output += f"Summary: {result['ai_summary']}\n"
        if result["results"]:
            # Include first 10 results as context
            preview = result["results"][:10]
            output += f"Data preview: {json.dumps(preview, default=str)}"
        return output
    except Exception as e:
        return f"Database query failed: {str(e)}"


def similar_fir_tool(db: Session, query: str) -> str:
    """Search for similar FIRs using semantic similarity.

    Args:
        db: Database session.
        query: Text describing a crime or incident.

    Returns:
        Formatted string with similar FIR results.
    """
    try:
        results = search_similar_firs(db, query, top_k=5)
        if not results:
            return "No similar FIRs found."

        output = "Similar FIRs found:\n"
        for i, r in enumerate(results, 1):
            output += (
                f"{i}. FIR {r['fir_number']} "
                f"(similarity: {r['similarity_score']:.2f}): "
                f"{r.get('summary', 'No summary')} "
                f"[Type: {r.get('crime_type', 'Unknown')}]\n"
            )
        return output
    except Exception as e:
        return f"Similar FIR search failed: {str(e)}"


def summarize_fir_tool(db: Session, fir_id_str: str) -> str:
    """Summarize a specific FIR by its ID.

    Args:
        db: Database session.
        fir_id_str: UUID string of the FIR.

    Returns:
        Formatted FIR summary.
    """
    try:
        fir_id = UUID(fir_id_str.strip())
        fir = db.query(FIR).filter(FIR.id == fir_id).first()
        if not fir:
            return f"FIR with ID {fir_id_str} not found."

        result = summarize_fir(fir.fir_text)
        output = f"FIR {fir.fir_number} Summary:\n"
        output += f"Crime: {result['crime_summary']}\n"
        output += f"Type: {result['crime_type']}\n"
        output += f"Timeline: {'; '.join(result.get('timeline', []))}\n"
        output += f"Suspects: {'; '.join(result.get('suspect_details', []))}\n"
        output += f"Victims: {'; '.join(result.get('victim_details', []))}\n"
        output += f"Locations: {'; '.join(result.get('locations', []))}\n"
        output += f"Evidence: {'; '.join(result.get('key_evidence', []))}\n"
        return output
    except ValueError:
        return f"Invalid FIR ID format: {fir_id_str}"
    except Exception as e:
        return f"FIR summarization failed: {str(e)}"


def repeat_offender_tool(db: Session, _query: str = "") -> str:
    """Check for repeat offenders across multiple crime cases.

    Args:
        db: Database session.
        _query: Ignored (tool takes no specific input).

    Returns:
        Formatted repeat offender analysis.
    """
    try:
        result = detect_repeat_offenders(db)
        if not result["offenders"]:
            return "No repeat offenders detected."

        output = "Repeat Offenders Detected:\n"
        for o in result["offenders"]:
            output += (
                f"- {o['name']} (alias: {o.get('alias', 'N/A')}, "
                f"risk: {o.get('risk_level', 'N/A')}): "
                f"{o['case_count']} cases\n"
            )
        output += f"\nAnalysis: {result['ai_analysis']}"
        return output
    except Exception as e:
        return f"Repeat offender check failed: {str(e)}"


def dashboard_insight_tool(db: Session, _query: str = "") -> str:
    """Generate AI insights from the crime dashboard data.

    Args:
        db: Database session.
        _query: Ignored.

    Returns:
        Dashboard insight narrative.
    """
    try:
        result = generate_dashboard_insights(db)
        return result["insight"]
    except Exception as e:
        return f"Dashboard insight generation failed: {str(e)}"


# Tool registry — maps tool names to functions
TOOL_REGISTRY = {
    "query_database": {
        "function": query_database_tool,
        "description": "Query the crime database using natural language. Use this to search for cases, filter by crime type, status, district, date range, etc.",
    },
    "search_similar_firs": {
        "function": similar_fir_tool,
        "description": "Search for similar FIRs using semantic similarity. Use when the user describes a crime and wants to find similar cases.",
    },
    "summarize_fir": {
        "function": summarize_fir_tool,
        "description": "Summarize a specific FIR by its ID. Extracts crime summary, timeline, suspects, victims, evidence.",
    },
    "check_repeat_offenders": {
        "function": repeat_offender_tool,
        "description": "Identify repeat offenders who appear in multiple crime cases. Shows risk levels and case counts.",
    },
    "dashboard_insights": {
        "function": dashboard_insight_tool,
        "description": "Generate AI narrative insights from the crime dashboard statistics. Shows overall crime situation, trends, and recommendations.",
    },
}
