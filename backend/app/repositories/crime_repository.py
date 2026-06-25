from sqlalchemy.orm import Session
from app.models.crime_case import CrimeCase


def create_case(db: Session, payload):
    case = CrimeCase(**payload.model_dump())
    db.add(case)
    db.commit()
    db.refresh(case)
    return case


def get_all_cases(db: Session):
    return db.query(CrimeCase).all()


def get_case_by_id(db: Session, case_id):
    return db.query(CrimeCase).filter(CrimeCase.id == case_id).first()