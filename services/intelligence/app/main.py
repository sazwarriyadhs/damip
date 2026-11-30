import json
import os
from pathlib import Path
import psycopg
import redis
import urllib.error
import urllib.request
from datetime import datetime, timezone

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="DAMIP Intelligence Engine",
    description="Digital asset market intelligence service",
    version="0.3.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3002", "http://127.0.0.1:3002", "http://localhost:3004", "http://127.0.0.1:3004"],
    allow_credentials=True,
    allow_methods=["GET", "OPTIONS"],
    allow_headers=["*"],
)

GO_API_BASE_URL = os.getenv(
    "DAMIP_GO_API_URL",
    "http://127.0.0.1:8081"
).rstrip("/")


def demo_response(data):
    return {
        "status": "ok",
        "mode": "SIMULATED",
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "data": data
    }


def load_go_assets():
    url = f"{GO_API_BASE_URL}/api/v1/assets"
    request = urllib.request.Request(
        url,
        headers={"Accept": "application/json"},
        method="GET"
    )

    try:
        with urllib.request.urlopen(request, timeout=5) as response:
            result = json.loads(response.read().decode("utf-8"))
    except (urllib.error.URLError, TimeoutError) as exc:
        raise HTTPException(
            status_code=502,
            detail=f"Go asset API unavailable: {exc}"
        )
    except (json.JSONDecodeError, UnicodeDecodeError):
        raise HTTPException(
            status_code=502,
            detail="Invalid JSON response from Go asset API"
        )

    if result.get("status") != "ok":
        raise HTTPException(
            status_code=502,
            detail="Go asset API returned an unsuccessful response"
        )

    assets = result.get("data")
    if not isinstance(assets, list):
        raise HTTPException(
            status_code=502,
            detail="Go asset API returned an invalid asset list"
        )

    return assets




def load_local_environment():
    """Load project .env values without overriding existing process variables."""
    env_file = Path(__file__).resolve().parents[3] / ".env"

    if not env_file.exists():
        return

    for raw_line in env_file.read_text(encoding="utf-8-sig").splitlines():
        line = raw_line.strip()

        if not line or line.startswith("#") or "=" not in line:
            continue

        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip()

        if value and value[0:1] in ("'", '"') and value[-1:] == value[0:1]:
            value = value[1:-1]

        if key and key not in os.environ:
            os.environ[key] = value


load_local_environment()


@app.get("/health/database")
def database_health():
    database_url = os.getenv("DATABASE_URL")

    if not database_url:
        raise HTTPException(
            status_code=503,
            detail="DATABASE_URL is not configured"
        )

    try:
        with psycopg.connect(database_url, connect_timeout=3) as connection:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1")
                cursor.fetchone()

        return {
            "status": "ok",
            "service": "damip-postgresql",
            "detail": "PostgreSQL connection and SELECT 1 successful"
        }
    except Exception:
        raise HTTPException(
            status_code=503,
            detail="PostgreSQL connection or query failed"
        )


@app.get("/health/redis")
def redis_health():
    redis_url = os.getenv("REDIS_URL")

    if not redis_url:
        raise HTTPException(
            status_code=503,
            detail="REDIS_URL is not configured"
        )

    client = None

    try:
        client = redis.Redis.from_url(
            redis_url,
            socket_connect_timeout=3,
            socket_timeout=3,
            decode_responses=True
        )

        if client.ping() is not True:
            raise RuntimeError("Redis PING returned an unexpected response")

        return {
            "status": "ok",
            "service": "damip-redis",
            "detail": "Redis PING successful"
        }
    except Exception:
        raise HTTPException(
            status_code=503,
            detail="Redis connection or PING failed"
        )
    finally:
        if client is not None:
            client.close()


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
        "engine": "DAMIP Intelligence Engine",
        "fair_value": "Available",
        "opportunity_detection": "Available",
        "anomaly_detection": "Available",
        "model_status": "Rule-based demonstration; not a trained production model",
        "asset_source": "Go API",
        "data_mode": "SIMULATED"
    })


@app.get("/api/v1/intelligence/fair-value")
def fair_value(price: float = 50.0, samples: int = 5):
    if price <= 0:
        raise HTTPException(status_code=400, detail="Price must be positive")

    estimated = round(price * 1.025, 2)

    return demo_response({
        "input_price": price,
        "estimated_fair_value": estimated,
        "difference_percent": 2.5,
        "sample_count": max(1, min(samples, 100)),
        "method": "Illustrative rule-based estimate"
    })


@app.get("/api/v1/intelligence/fair-values")
def fair_values():
    assets = load_go_assets()
    results = []

    for asset in assets:
        if not isinstance(asset, dict):
            continue

        name = asset.get("name")
        if not isinstance(name, str) or not name.strip():
            continue

        try:
            lowest = float(asset["lowest"])
            highest = float(asset["highest"])
            reference_value = float(asset["fair_value"])
        except (KeyError, TypeError, ValueError):
            continue

        if (
            lowest <= 0
            or highest < lowest
            or reference_value <= 0
        ):
            continue

        midpoint = (lowest + highest) / 2
        deviation = ((reference_value - midpoint) / midpoint) * 100

        results.append({
            "asset": name,
            "lowest_price": round(lowest, 2),
            "highest_price": round(highest, 2),
            "market_midpoint": round(midpoint, 2),
            "reference_value": round(reference_value, 2),
            "deviation_percent": round(deviation, 2),
            "price_range": round(highest - lowest, 2),
            "method": "Go API reference value compared with market range midpoint"
        })

    return demo_response(results)

@app.get("/api/v1/intelligence/opportunities")
def opportunities():
    assets = load_go_assets()
    results = []

    for asset in assets:
        if not isinstance(asset, dict):
            continue

        name = asset.get("name")
        if not isinstance(name, str) or not name.strip():
            continue

        try:
            lowest = float(asset["lowest"])
            highest = float(asset["highest"])
            spread = float(asset["spread"])
        except (KeyError, TypeError, ValueError):
            continue

        if (
            lowest <= 0
            or highest < lowest
            or spread < 0
        ):
            continue

        results.append({
            "asset": name,
            "spread_percent": round(spread, 2),
            "estimated_gap": round(highest - lowest, 2),
            "signal": asset.get("signal", "Unclassified")
        })

    return demo_response(results)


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