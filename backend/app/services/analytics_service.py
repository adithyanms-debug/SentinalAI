from sqlalchemy.orm import Session

from app.repositories.analytics_repository import (
    get_category_summary,
    get_location_summary,
    get_monthly_trends,
    get_status_summary,
)


def get_status_summary_service(db: Session):
    return {
        "data": [
            {"status": row.status, "count": row.case_count}
            for row in get_status_summary(db)
        ]
    }


def get_category_summary_service(db: Session):
    return {
        "data": [
            {"crime_type": row.crime_type, "count": row.case_count}
            for row in get_category_summary(db)
        ]
    }


def get_monthly_trends_service(db: Session):
    return {
        "data": [
            {"month": row.month.strftime("%Y-%m"), "count": row.case_count}
            for row in get_monthly_trends(db)
        ]
    }


def get_location_summary_service(db: Session):
    return {
        "data": [
            {"district": row.district, "count": row.case_count}
            for row in get_location_summary(db)
        ]
    }
