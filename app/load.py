from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.dialects.postgresql import insert
from typing import List
import logging
from .config import DATABASE_URL
from .models import CryptoPrice, Base
from .transform import PriceRecord

logger = logging.getLogger(__name__)

engine = create_async_engine(
    DATABASE_URL,
    pool_size=5,
    max_overflow=10,
    pool_pre_ping=True,
    pool_recycle=1800,
)

async def init_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

async def load_prices(records: List[PriceRecord]):
    if not records:
        return

    values = [{"timestamp": r.timestamp, "currency": r.currency, "price_usd": r.price_usd} for r in records]
    stmt = insert(CryptoPrice).values(values).on_conflict_do_nothing(index_elements=["timestamp", "currency"])

    async with AsyncSession(engine) as session:
        try:
            await session.execute(stmt)
            await session.commit()
            logger.info(f"Loaded {len(values)} records into database.")
        except Exception as e:
            await session.rollback()
            logger.error(f"Failed to load data: {e}")
            raise