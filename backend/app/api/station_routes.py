from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.dependencies import get_db
from app.schemas.police_station_schema import PoliceStationCreate, PoliceStationResponse
from app.services.station_service import create_station_service, get_all_stations_service

router = APIRouter()


@router.post("/", response_model=PoliceStationResponse)
def create_station(payload: PoliceStationCreate, db: Session = Depends(get_db)):
    return create_station_service(db, payload)


@router.get("/", response_model=list[PoliceStationResponse])
def get_all_stations_service(db: Session = Depends(get_db)):
    return get_all_stations_service(db)