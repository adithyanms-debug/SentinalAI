from datetime import date
from uuid import UUID

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.core.dependencies import get_db
from app.schemas.crime_case_schema import CrimeCaseSearchResponse
from app.services.crime_service import search_cases_service

router = APIRouter()


@router.get("/search", response_model=CrimeCaseSearchResponse)
def search_cases(
    keyword: str | None = Query(default=None),
    status: str | None = Query(default=None),
    crime_type: str | None = Query(default=None),
    district: str | None = Query(default=None),
    station_id: UUID | None = Query(default=None),
    start_date: date | None = Query(default=None),
    end_date: date | None = Query(default=None),
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    db: Session = Depends(get_db),
):
    return search_cases_service(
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
