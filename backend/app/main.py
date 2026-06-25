from fastapi import FastAPI
from app.db.postgres import Base, engine
from app.db import base
from app.api import auth_routes, station_routes, crime_routes, fir_routes, criminal_routes

app = FastAPI(title="SentinelAI Backend")

Base.metadata.create_all(bind=engine)

app.include_router(auth_routes.router, prefix="/auth", tags=["Auth"])
app.include_router(station_routes.router, prefix="/stations", tags=["Stations"])
app.include_router(crime_routes.router, prefix="/cases", tags=["Crime Cases"])
app.include_router(fir_routes.router, prefix="/firs", tags=["FIRs"])
app.include_router(criminal_routes.router, prefix="/criminals", tags=["Criminals"])


@app.get("/")
def root():
    return {"message": "SentinelAI backend running"}