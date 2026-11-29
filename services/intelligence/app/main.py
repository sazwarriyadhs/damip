from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timezone

app = FastAPI(
    title="DAMIP Intelligence Engine",
    description="Demonstration market intelligence algorithms",
    version="0.2.0"
)



app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3002", "http://127.0.0.1:3002"],
    allow_credentials=True,
    allow_methods=["GET", "OPTIONS"],
    allow_headers=["*"],
)

def demo_response(data):
    return {
        "status": "ok",
        "mode": "SIMULATED",
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "data": data
    }

@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "damip-intelligence",
        "mode": "SIMULATED"
    }

@app.get("/api/v1/intelligence/overview")
def overview():
    return demo_response({
        "engine": "Demo analytics engine",
        "fair_value": "Available",
        "opportunity_detection": "Available",
        "anomaly_detection": "Available",
        "model_status": "Rule-based demonstration; not a trained production model"
    })

@app.get("/api/v1/intelligence/fair-value")
def fair_value(price: float = 50.0, samples: int = 5):
    if price <= 0:
        return {"status": "error", "message": "Price must be positive"}

    estimated = round(price * 1.025, 2)

    return demo_response({
        "input_price": price,
        "estimated_fair_value": estimated,
        "difference_percent": 2.5,
        "sample_count": max(1, min(samples, 100)),
        "method": "Illustrative rule-based estimate"
    })

@app.get("/api/v1/intelligence/opportunities")
def opportunities():
    return demo_response([
        {
            "asset": "AK-47 | Redline",
            "spread_percent": 8.71,
            "estimated_gap": 4.20,
            "signal": "Opportunity"
        },
        {
            "asset": "AWP | Asiimov",
            "spread_percent": 7.10,
            "estimated_gap": 6.50,
            "signal": "Watch"
        }
    ])

@app.get("/api/v1/intelligence/anomalies")
def anomalies():
    return demo_response([
        {
            "asset": "M4A4 | Howl",
            "type": "Illustrative price deviation",
            "severity": "Medium",
            "status": "Demo detection"
        }
    ])