from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.dependencies import get_db
from app.schemas.fir_schema import FIRCreate, FIRResponse
from app.models.fir import FIR

router = APIRouter()


@router.post("/", response_model=FIRResponse)
def create_fir(payload: FIRCreate, db: Session = Depends(get_db)):
    fir = FIR(**payload.model_dump())
    db.add(fir)
    db.commit()
    db.refresh(fir)
    return fir