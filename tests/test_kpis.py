import pytest
from backend.app.services.kpi_service import KPIMetricsEngine

def test_kpi_metrics_calculation():
    engine = KPIMetricsEngine()
    metrics = engine.get_realtime_kpis()
    assert "token_throughput_tps" in metrics
    assert "p99_latency_ms" in metrics
    assert "rag_precision_score" in metrics
    assert "agent_success_rate_pct" in metrics
    assert metrics["agent_success_rate_pct"] > 90.0

def test_kpi_summary_status():
    engine = KPIMetricsEngine()
    summary = engine.get_kpi_summary()
    assert summary["status"] == "HEALTHY"
    assert "kpis" in summary
