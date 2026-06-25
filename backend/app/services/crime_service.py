from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.repositories.crime_repository import create_case, get_all_cases, get_case_by_id


def create_case_service(db: Session, payload):
    return create_case(db, payload)


def get_all_cases_service(db: Session):
    return get_all_cases(db)


def get_case_by_id_service(db: Session, case_id):
    case = get_case_by_id(db, case_id)
    if not case:
        raise HTTPException(status_code=404, detail="Case not found")
    return case