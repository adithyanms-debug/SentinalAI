"""
FIR Summarization Service — AI-powered FIR analysis.

Features:
- Structured FIR summarization
- Crime type classification
- Named entity extraction
- Keyword extraction
"""

import logging

from app.ai.llm_client import generate_structured, generate_text

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# FIR Summarization
# ---------------------------------------------------------------------------

_SUMMARIZATION_SYSTEM = """You are an expert crime investigation analyst for the Indian police force.
Your job is to analyze First Information Reports (FIRs) and extract structured intelligence.
Be precise, factual, and focus on investigation-relevant details.
If information is not available in the FIR, return empty lists or 'Not specified'."""

_SUMMARIZATION_SCHEMA = {
    "type": "object",
    "properties": {
        "crime_summary": {
            "type": "string",
            "description": "Concise 2-3 sentence summary of the crime incident.",
        },
        "crime_type": {
            "type": "string",
            "description": "Primary crime category (e.g., Theft, Robbery, Assault, Burglary, Cyber Crime, Kidnapping, Drug Offence, Domestic Violence, Murder, Fraud, Other).",
        },
        "timeline": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Chronological sequence of events mentioned in the FIR.",
        },
        "suspect_details": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Details about suspects or accused persons.",
        },
        "victim_details": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Details about victims.",
        },
        "locations": {
            "type": "array",
            "items": {"type": "string"},
            "description": "All locations mentioned in the FIR.",
        },
        "key_evidence": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Evidence items mentioned or potential evidence leads.",
        },
        "investigation_notes": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Investigation recommendations or important notes.",
        },
        "keywords": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Searchable keywords for this FIR.",
        },
    },
    "required": [
        "crime_summary",
        "crime_type",
        "timeline",
        "suspect_details",
        "victim_details",
        "locations",
        "key_evidence",
        "investigation_notes",
        "keywords",
    ],
}


def summarize_fir(fir_text: str) -> dict:
    """Summarize a FIR into structured investigation intelligence.

    Args:
        fir_text: The full text of the FIR.

    Returns:
        Dict matching _SUMMARIZATION_SCHEMA with extracted information.
    """
    prompt = f"""Analyze the following First Information Report (FIR) and extract structured intelligence.

FIR TEXT:
---
{fir_text}
---

Extract all relevant information for investigation purposes."""

    return generate_structured(
        prompt=prompt,
        response_schema=_SUMMARIZATION_SCHEMA,
        system_instruction=_SUMMARIZATION_SYSTEM,
    )


# ---------------------------------------------------------------------------
# Crime Classification
# ---------------------------------------------------------------------------

_CLASSIFICATION_SCHEMA = {
    "type": "object",
    "properties": {
        "predicted_type": {
            "type": "string",
            "description": "The crime category. Must be one of: Theft, Robbery, Burglary, Assault, Cyber Crime, Kidnapping, Drug Offence, Domestic Violence, Murder, Fraud, Sexual Offence, Vandalism, Other.",
        },
        "confidence": {
            "type": "string",
            "description": "Confidence level: High, Medium, or Low.",
        },
        "reasoning": {
            "type": "string",
            "description": "Brief reasoning for the classification.",
        },
    },
    "required": ["predicted_type", "confidence", "reasoning"],
}


def classify_crime(fir_text: str) -> dict:
    """Classify a FIR into a predefined crime category.

    Args:
        fir_text: The full text of the FIR.

    Returns:
        Dict with predicted_type, confidence, and reasoning.
    """
    prompt = f"""Classify the following FIR into exactly one crime category.

Categories: Theft, Robbery, Burglary, Assault, Cyber Crime, Kidnapping,
Drug Offence, Domestic Violence, Murder, Fraud, Sexual Offence, Vandalism, Other.

FIR TEXT:
---
{fir_text}
---"""

    return generate_structured(
        prompt=prompt,
        response_schema=_CLASSIFICATION_SCHEMA,
        system_instruction=_SUMMARIZATION_SYSTEM,
    )


# ---------------------------------------------------------------------------
# Entity Extraction
# ---------------------------------------------------------------------------

_ENTITY_SCHEMA = {
    "type": "object",
    "properties": {
        "persons": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Names of all persons mentioned.",
        },
        "victims": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Names/descriptions of victims.",
        },
        "suspects": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Names/descriptions of suspects or accused.",
        },
        "vehicles": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Vehicle descriptions, registration numbers.",
        },
        "phone_numbers": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Phone numbers mentioned.",
        },
        "locations": {
            "type": "array",
            "items": {"type": "string"},
            "description": "All locations, addresses, landmarks.",
        },
        "dates": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Dates and times mentioned.",
        },
        "weapons": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Weapons or tools used in the crime.",
        },
        "crime_objects": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Objects involved (stolen items, drugs, etc.).",
        },
    },
    "required": [
        "persons",
        "victims",
        "suspects",
        "vehicles",
        "phone_numbers",
        "locations",
        "dates",
        "weapons",
        "crime_objects",
    ],
}


def extract_entities(fir_text: str) -> dict:
    """Extract named entities from a FIR.

    Args:
        fir_text: The full text of the FIR.

    Returns:
        Dict with categorized entity lists.
    """
    prompt = f"""Extract all important entities from the following FIR.
Categorize them into: persons, victims, suspects, vehicles, phone_numbers,
locations, dates, weapons, crime_objects.

FIR TEXT:
---
{fir_text}
---"""

    return generate_structured(
        prompt=prompt,
        response_schema=_ENTITY_SCHEMA,
        system_instruction=_SUMMARIZATION_SYSTEM,
    )


# ---------------------------------------------------------------------------
# Keyword Extraction
# ---------------------------------------------------------------------------

_KEYWORD_SCHEMA = {
    "type": "object",
    "properties": {
        "keywords": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Searchable keywords and key phrases from the FIR. Include crime type, objects, locations, methods, time of day, etc.",
        },
    },
    "required": ["keywords"],
}


def extract_keywords(fir_text: str) -> list[str]:
    """Extract searchable keywords from a FIR.

    Args:
        fir_text: The full text of the FIR.

    Returns:
        List of keyword strings.
    """
    prompt = f"""Generate searchable keywords from the following FIR.
Include: crime type, objects involved, locations, methods, time references,
and any other investigation-relevant terms.

FIR TEXT:
---
{fir_text}
---"""

    result = generate_structured(
        prompt=prompt,
        response_schema=_KEYWORD_SCHEMA,
        system_instruction=_SUMMARIZATION_SYSTEM,
    )
    return result.get("keywords", [])
