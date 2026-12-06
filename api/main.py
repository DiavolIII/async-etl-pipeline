from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy import text
import os
from datetime import datetime, timedelta
from dotenv import load_dotenv

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql+asyncpg://etl_user:etl_password@localhost:5432/etl_db")
engine = create_async_engine(DATABASE_URL)

app = FastAPI(title="Crypto ETL API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/history")
async def get_history(period: str = "day"):
    now = datetime.utcnow()
    if period == "day": start_time = now - timedelta(days=1)
    elif period == "week": start_time = now - timedelta(weeks=1)
    elif period == "month": start_time = now - timedelta(days=30)
    elif period == "year": start_time = now - timedelta(days=365)
    else: start_time = now - timedelta(days=1)

    async with AsyncSession(engine) as session:
        result = await session.execute(
            text("SELECT timestamp, currency, price_usd FROM crypto_prices WHERE timestamp >= :start_time ORDER BY timestamp ASC"),
            {"start_time": start_time}
        )
        data = {}
        for row in result.fetchall():
            ts = row.timestamp.isoformat()
            if row.currency not in data: data[row.currency] = []
            data[row.currency].append({"time": ts, "price": float(row.price_usd)})
        return data

@app.get("/api/summary")
async def get_summary():
    async with AsyncSession(engine) as session:
        result = await session.execute(text("SELECT DISTINCT ON (currency) currency, price_usd, timestamp FROM crypto_prices ORDER BY currency, timestamp DESC"))
        latest = {row.currency: {"price": float(row.price_usd), "time": row.timestamp.isoformat()} for row in result.fetchall()}

        result_stats = await session.execute(text("SELECT currency, MIN(price_usd) as min_p, MAX(price_usd) as max_p, AVG(price_usd) as avg_p FROM crypto_prices GROUP BY currency"))
        stats = {row.currency: {"min": float(row.min_p), "max": float(row.max_p), "avg": float(row.avg_p)} for row in result_stats.fetchall()}
        
        return {"latest": latest, "stats": stats}