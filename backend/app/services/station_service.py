from sqlalchemy.orm import Session
from app.models.police_station import PoliceStation


def create_station_service(db: Session, payload):
    station = PoliceStation(**payload.model_dump())
    db.add(station)
    db.commit()
    db.refresh(station)
    return station


def get_all_stations_service(db: Session):
    return db.query(PoliceStation).all()