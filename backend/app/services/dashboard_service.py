from sqlalchemy.orm import Session

from app.repositories.dashboard_repository import (
    get_cases_by_crime_type,
    get_cases_by_status,
    get_monthly_case_trend,
    get_recent_cases,
    get_status_group_count,
    get_total_cases,
)


def get_dashboard_summary_service(db: Session):
    monthly_trend = []
    for row in get_monthly_case_trend(db):
        monthly_trend.append(
            {
                "month": row.month.strftime("%Y-%m"),
                "count": row.case_count,
            }
        )

    return {
        "total_cases": get_total_cases(db),
        "open_pending_cases": get_status_group_count(db, ["OPEN", "PENDING"]),
        "resolved_closed_cases": get_status_group_count(db, ["CLOSED", "RESOLVED"]),
        "cases_by_status": [
            {"status": row.status, "count": row.case_count}
            for row in get_cases_by_status(db)
        ],
        "cases_by_crime_type": [
            {"crime_type": row.crime_type, "count": row.case_count}
            for row in get_cases_by_crime_type(db)
        ],
        "recent_cases": get_recent_cases(db),
        "monthly_case_trend": monthly_trend,
    }
