"""
Natural Language Query Service — Convert plain English to SQL.

Pipeline:
1. Receive natural language query
2. Generate SQL using Gemini with full DB schema context
3. Validate SQL (SELECT only, no mutations)
4. Execute against PostgreSQL
5. Summarize results using LLM
"""

import logging
import re

from sqlalchemy import text
from sqlalchemy.orm import Session

from app.ai.llm_client import generate_structured, generate_text

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Database Schema Description (given to the LLM for SQL generation)
# ---------------------------------------------------------------------------

DB_SCHEMA = """
DATABASE SCHEMA:

Table: crime_cases
  - id: UUID (primary key)
  - case_number: VARCHAR (unique, e.g., "CR-2024-001")
  - title: VARCHAR (case title)
  - description: TEXT (detailed case description)
  - crime_type: VARCHAR (e.g., "Theft", "Robbery", "Assault", "Burglary", "Cyber Crime", "Kidnapping", "Drug Offence", "Domestic Violence", "Murder", "Fraud")
  - status: VARCHAR (e.g., "OPEN", "PENDING", "CLOSED", "RESOLVED")
  - district: VARCHAR (e.g., "North", "South", "East", "West", "Central", "Bengaluru", "Mumbai")
  - station_id: UUID (FK → police_stations.id)
  - incident_date: DATE
  - latitude: FLOAT (nullable)
  - longitude: FLOAT (nullable)
  - created_by: UUID (FK → users.id)
  - created_at: TIMESTAMP WITH TIME ZONE

Table: firs
  - id: UUID (primary key)
  - crime_case_id: UUID (FK → crime_cases.id)
  - fir_number: VARCHAR (unique, e.g., "FIR-2024-001")
  - fir_text: TEXT (full FIR content)
  - summary_text: TEXT (nullable, AI-generated summary)
  - created_at: TIMESTAMP WITH TIME ZONE

Table: criminals
  - id: UUID (primary key)
  - name: VARCHAR
  - alias: VARCHAR (nullable)
  - age: INTEGER (nullable)
  - district: VARCHAR (nullable)
  - risk_level: VARCHAR (nullable, e.g., "High", "Medium", "Low")

Table: case_criminal_map
  - id: UUID (primary key)
  - case_id: UUID (FK → crime_cases.id)
  - criminal_id: UUID (FK → criminals.id)
  - role_in_case: VARCHAR (nullable, e.g., "suspect", "accused", "witness")

Table: evidence
  - id: UUID (primary key)
  - case_id: UUID (FK → crime_cases.id)
  - evidence_type: VARCHAR (e.g., "physical", "digital", "documentary", "forensic")
  - description: TEXT (nullable)
  - file_path: VARCHAR (nullable)

Table: police_stations
  - id: UUID (primary key)
  - station_name: VARCHAR
  - district: VARCHAR
  - latitude: FLOAT (nullable)
  - longitude: FLOAT (nullable)

Table: users
  - id: UUID (primary key)
  - name: VARCHAR
  - email: VARCHAR (unique)
  - role: VARCHAR (e.g., "officer", "admin", "inspector")
  - created_at: TIMESTAMP WITH TIME ZONE

IMPORTANT:
- Use PostgreSQL syntax.
- Always use ILIKE for case-insensitive text matching.
- For date filtering use: incident_date >= '...' or date_trunc('month', incident_date).
- Use "last N days" as: incident_date >= CURRENT_DATE - INTERVAL 'N days'.
- Do NOT use LIMIT unless user asks for a specific number. Default LIMIT is 50.
- Always return case_number, title, crime_type, status, district, incident_date for crime_cases queries.
"""

_SQL_GENERATION_SCHEMA = {
    "type": "object",
    "properties": {
        "sql": {
            "type": "string",
            "description": "A valid PostgreSQL SELECT query.",
        },
        "explanation": {
            "type": "string",
            "description": "Brief explanation of what the query does.",
        },
    },
    "required": ["sql", "explanation"],
}

# SQL patterns that are NOT allowed
_BLOCKED_PATTERNS = re.compile(
    r"\b(DROP|DELETE|UPDATE|INSERT|ALTER|TRUNCATE|CREATE|GRANT|REVOKE|EXEC|EXECUTE)\b",
    re.IGNORECASE,
)


def _validate_sql(sql: str) -> tuple[bool, str]:
    """Validate that the generated SQL is safe to execute.

    Returns:
        Tuple of (is_valid, error_message).
    """
    sql_clean = sql.strip().rstrip(";")

    # Must start with SELECT or WITH (for CTEs)
    if not re.match(r"^\s*(SELECT|WITH)\b", sql_clean, re.IGNORECASE):
        return False, "Query must be a SELECT statement."

    # Check for blocked patterns
    if _BLOCKED_PATTERNS.search(sql_clean):
        return False, "Query contains blocked SQL operations (mutations not allowed)."

    # Check for semicolons mid-query (potential injection)
    if ";" in sql_clean:
        return False, "Multiple statements not allowed."

    return True, ""


def process_natural_language_query(db: Session, query_text: str) -> dict:
    """Convert a natural language query to SQL, execute, and summarize.

    Args:
        db: Database session.
        query_text: Plain English query.

    Returns:
        Dict with original_query, generated_sql, results, ai_summary, row_count.
    """
    # Step 1: Generate SQL
    prompt = f"""Convert the following natural language query into a PostgreSQL SELECT query.

{DB_SCHEMA}

USER QUERY: "{query_text}"

Generate a valid, safe SELECT query. Include LIMIT 50 unless the user specifies otherwise."""

    sql_result = generate_structured(
        prompt=prompt,
        response_schema=_SQL_GENERATION_SCHEMA,
        system_instruction=(
            "You are a SQL expert. Generate only valid PostgreSQL SELECT queries. "
            "Never generate mutation queries (INSERT, UPDATE, DELETE, DROP)."
        ),
    )

    generated_sql = sql_result["sql"].strip().rstrip(";")

    # Step 2: Validate SQL
    is_valid, error_msg = _validate_sql(generated_sql)
    if not is_valid:
        return {
            "original_query": query_text,
            "generated_sql": generated_sql,
            "results": [],
            "ai_summary": f"SQL validation failed: {error_msg}",
            "row_count": 0,
        }

    # Step 3: Execute query
    try:
        result = db.execute(text(generated_sql))
        columns = list(result.keys())
        rows = result.fetchall()

        results = [dict(zip(columns, row)) for row in rows]

        # Convert non-serializable types
        for row_dict in results:
            for key, value in row_dict.items():
                if hasattr(value, "isoformat"):
                    row_dict[key] = value.isoformat()
                elif hasattr(value, "hex"):  # UUID
                    row_dict[key] = str(value)

    except Exception as e:
        logger.error("SQL execution failed: %s\nSQL: %s", e, generated_sql)
        return {
            "original_query": query_text,
            "generated_sql": generated_sql,
            "results": [],
            "ai_summary": f"Query execution failed: {str(e)}",
            "row_count": 0,
        }

    # Step 4: Summarize results
    if not results:
        ai_summary = "No results found matching your query."
    else:
        # Limit results text for summarization to avoid token limits
        results_preview = str(results[:20])
        summary_prompt = f"""The user asked: "{query_text}"

The query returned {len(results)} results. Here is a preview:
{results_preview}

Provide a concise, natural language summary of the results.
Highlight key findings, patterns, or notable data points."""

        ai_summary = generate_text(
            prompt=summary_prompt,
            system_instruction=(
                "You are a crime data analyst. Summarize query results "
                "concisely for law enforcement investigators."
            ),
        )

    return {
        "original_query": query_text,
        "generated_sql": generated_sql,
        "results": results,
        "ai_summary": ai_summary,
        "row_count": len(results),
    }
