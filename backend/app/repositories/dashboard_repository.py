from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.crime_case import CrimeCase


def get_total_cases(db: Session) -> int:
    return db.query(func.count(CrimeCase.id)).scalar() or 0


def get_status_group_count(db: Session, statuses: list[str]) -> int:
    normalized_statuses = [status.lower() for status in statuses]
    return (
        db.query(func.count(CrimeCase.id))
        .filter(func.lower(CrimeCase.status).in_(normalized_statuses))
        .scalar()
        or 0
    )


def get_cases_by_status(db: Session):
    return (
        db.query(CrimeCase.status, func.count(CrimeCase.id).label("case_count"))
        .group_by(CrimeCase.status)
        .order_by(CrimeCase.status)
        .all()
    )


def get_cases_by_crime_type(db: Session):
    return (
        db.query(CrimeCase.crime_type, func.count(CrimeCase.id).label("case_count"))
        .group_by(CrimeCase.crime_type)
        .order_by(CrimeCase.crime_type)
        .all()
    )


def get_recent_cases(db: Session, limit: int = 5):
    return (
        db.query(CrimeCase)
        .order_by(CrimeCase.created_at.desc())
        .limit(limit)
        .all()
    )


def get_monthly_case_trend(db: Session):
    month_bucket = func.date_trunc("month", CrimeCase.incident_date).label("month")
    return (
        db.query(month_bucket, func.count(CrimeCase.id).label("case_count"))
        .group_by(month_bucket)
        .order_by(month_bucket)
        .all()
    )
