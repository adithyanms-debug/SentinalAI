from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.dependencies import get_db
from app.schemas.analytics_schema import (
    CategorySummaryResponse,
    LocationSummaryResponse,
    MonthlyTrendsResponse,
    StatusSummaryResponse,
)
from app.services.analytics_service import (
    get_category_summary_service,
    get_location_summary_service,
    get_monthly_trends_service,
    get_status_summary_service,
)

router = APIRouter()


@router.get("/status-summary", response_model=StatusSummaryResponse)
def get_status_summary(db: Session = Depends(get_db)):
    return get_status_summary_service(db)


@router.get("/category-summary", response_model=CategorySummaryResponse)
def get_category_summary(db: Session = Depends(get_db)):
    return get_category_summary_service(db)


@router.get("/monthly-trends", response_model=MonthlyTrendsResponse)
def get_monthly_trends(db: Session = Depends(get_db)):
    return get_monthly_trends_service(db)


@router.get("/location-summary", response_model=LocationSummaryResponse)
def get_location_summary(db: Session = Depends(get_db)):
    return get_location_summary_service(db)
