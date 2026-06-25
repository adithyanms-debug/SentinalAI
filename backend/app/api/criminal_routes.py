from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.dependencies import get_db
from app.schemas.criminal_schema import CriminalCreate, CriminalResponse
from app.models.criminal import Criminal

router = APIRouter()


@router.post("/", response_model=CriminalResponse)
def create_criminal(payload: CriminalCreate, db: Session = Depends(get_db)):
    criminal = Criminal(**payload.model_dump())
    db.add(criminal)
    db.commit()
    db.refresh(criminal)
    return criminal