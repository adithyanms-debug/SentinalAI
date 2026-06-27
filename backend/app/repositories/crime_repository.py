from sqlalchemy.orm import Session
from sqlalchemy import or_, func
from app.models.audit_log import AuditLog
from app.models.case_criminal_map import CaseCriminalMap
from app.models.crime_case import CrimeCase
from app.models.criminal import Criminal
from app.models.evidence import Evidence
from app.models.fir import FIR
from app.models.police_station import PoliceStation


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


def search_cases(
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
    query = db.query(CrimeCase)

    if keyword:
        search_value = f"%{keyword}%"
        query = query.filter(
            or_(
                CrimeCase.case_number.ilike(search_value),
                CrimeCase.title.ilike(search_value),
                CrimeCase.description.ilike(search_value),
                CrimeCase.crime_type.ilike(search_value),
                CrimeCase.district.ilike(search_value),
                CrimeCase.status.ilike(search_value),
            )
        )

    if status:
        query = query.filter(func.lower(CrimeCase.status) == status.lower())

    if crime_type:
        query = query.filter(func.lower(CrimeCase.crime_type) == crime_type.lower())

    if district:
        query = query.filter(func.lower(CrimeCase.district) == district.lower())

    if station_id:
        query = query.filter(CrimeCase.station_id == station_id)

    if start_date:
        query = query.filter(CrimeCase.incident_date >= start_date)

    if end_date:
        query = query.filter(CrimeCase.incident_date <= end_date)

    total = query.count()
    results = (
        query.order_by(CrimeCase.created_at.desc())
        .offset(offset)
        .limit(limit)
        .all()
    )

    return total, results


def get_case_detail(db: Session, case_id):
    case = db.query(CrimeCase).filter(CrimeCase.id == case_id).first()
    if not case:
        return None

    station = (
        db.query(PoliceStation)
        .filter(PoliceStation.id == case.station_id)
        .first()
    )
    firs = db.query(FIR).filter(FIR.crime_case_id == case_id).all()
    evidence = db.query(Evidence).filter(Evidence.case_id == case_id).all()
    criminal_rows = (
        db.query(Criminal, CaseCriminalMap.role_in_case)
        .join(CaseCriminalMap, CaseCriminalMap.criminal_id == Criminal.id)
        .filter(CaseCriminalMap.case_id == case_id)
        .all()
    )
    status_history = (
        db.query(AuditLog)
        .filter(AuditLog.entity_id == str(case_id))
        .order_by(AuditLog.created_at.desc())
        .all()
    )

    criminals = []
    for criminal, role_in_case in criminal_rows:
        criminals.append(
            {
                "id": criminal.id,
                "name": criminal.name,
                "alias": criminal.alias,
                "age": criminal.age,
                "district": criminal.district,
                "risk_level": criminal.risk_level,
                "role_in_case": role_in_case,
            }
        )

    return {
        "case": case,
        "police_station": station,
        "firs": firs,
        "evidence": evidence,
        "criminals": criminals,
        "status_history": status_history,
    }
