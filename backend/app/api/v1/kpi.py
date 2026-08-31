from fastapi import APIRouter
from backend.app.services.kpi_service import KPIMetricsEngine

router = APIRouter(prefix="/kpis", tags=["KPIs"])
engine = KPIMetricsEngine()

@router.get("/live")
def get_live_kpis():
    return engine.get_realtime_kpis()

@router.get("/summary")
def get_kpi_summary():
    return engine.get_kpi_summary()
