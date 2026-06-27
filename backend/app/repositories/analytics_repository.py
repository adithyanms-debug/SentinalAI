from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.crime_case import CrimeCase


def get_status_summary(db: Session):
    return (
        db.query(CrimeCase.status, func.count(CrimeCase.id).label("case_count"))
        .group_by(CrimeCase.status)
        .order_by(CrimeCase.status)
        .all()
    )


def get_category_summary(db: Session):
    return (
        db.query(CrimeCase.crime_type, func.count(CrimeCase.id).label("case_count"))
        .group_by(CrimeCase.crime_type)
        .order_by(CrimeCase.crime_type)
        .all()
    )


def get_monthly_trends(db: Session):
    month_bucket = func.date_trunc("month", CrimeCase.incident_date).label("month")
    return (
        db.query(month_bucket, func.count(CrimeCase.id).label("case_count"))
        .group_by(month_bucket)
        .order_by(month_bucket)
        .all()
    )


def get_location_summary(db: Session):
    return (
        db.query(CrimeCase.district, func.count(CrimeCase.id).label("case_count"))
        .group_by(CrimeCase.district)
        .order_by(CrimeCase.district)
        .all()
    )
