from fastapi import FastAPI
from app.db.postgres import Base, engine
from app.db import base
from app.api import (
    analytics_routes,
    auth_routes,
    case_detail_routes,
    case_search_routes,
    station_routes,
    crime_routes,
    fir_routes,
    criminal_routes,
    dashboard_routes,
)

app = FastAPI(title="SentinelAI Backend")

Base.metadata.create_all(bind=engine)

app.include_router(auth_routes.router, prefix="/auth", tags=["Auth"])
app.include_router(station_routes.router, prefix="/stations", tags=["Stations"])
app.include_router(crime_routes.router, prefix="/cases", tags=["Crime Cases"])
app.include_router(fir_routes.router, prefix="/firs", tags=["FIRs"])
app.include_router(criminal_routes.router, prefix="/criminals", tags=["Criminals"])
app.include_router(dashboard_routes.router, prefix="/api/dashboard", tags=["Dashboard"])
app.include_router(analytics_routes.router, prefix="/api/analytics", tags=["Analytics"])
app.include_router(case_search_routes.router, prefix="/api/cases", tags=["Case Search"])
app.include_router(case_detail_routes.router, prefix="/api/cases", tags=["Case Detail"])


@app.get("/")
def root():
    return {"message": "SentinelAI backend running"}
