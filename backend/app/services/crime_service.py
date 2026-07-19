from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.repositories.crime_repository import (
    create_case,
    get_all_cases,
    get_case_by_id,
    get_case_detail,
    search_cases,
)


def create_case_service(db: Session, payload):
    return create_case(db, payload)


def get_all_cases_service(db: Session):
    return get_all_cases(db)


def get_case_by_id_service(db: Session, case_id):
    case = get_case_by_id(db, case_id)
    if not case:
        raise HTTPException(status_code=404, detail="Case not found")
    return case


def search_cases_service(
    db: Session,
    keyword=None,
    status=None,
    crime_type=None,
    district=None,
    station_id=None,
    start_date=None,
    end_date=None,
    limit=20,
    offset=0,
):
    total, results = search_cases(
        db=db,
        keyword=keyword,
        status=status,
        crime_type=crime_type,
        district=district,
        station_id=station_id,
        start_date=start_date,
        end_date=end_date,
        limit=limit,
        offset=offset,
    )

    return {
        "total": total,
        "limit": limit,
        "offset": offset,
        "results": results,
    }


def get_case_detail_service(db: Session, case_id):
    case_detail = get_case_detail(db, case_id)
    if not case_detail:
        raise HTTPException(status_code=404, detail="Case not found")
    return case_detail
