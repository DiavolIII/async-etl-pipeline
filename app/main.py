import asyncio
import argparse
import logging
import sys
import aiohttp
from .extract import fetch_prices
from .transform import transform
from .load import init_db, load_prices, engine
from .config import INTERVAL_SECONDS

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    handlers=[logging.FileHandler("etl.log"), logging.StreamHandler(sys.stdout)]
)
logger = logging.getLogger(__name__)

async def run_pipeline(session: aiohttp.ClientSession):
    try:
        raw = await fetch_prices(session)
        records = transform(raw)
        await load_prices(records)
    except Exception as e:
        logger.error(f"Pipeline iteration failed: {e}", exc_info=True)

async def main():
    parser = argparse.ArgumentParser(description="Async Crypto ETL Pipeline")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--once", action="store_true", help="Run ETL once and exit")
    group.add_argument("--daemon", action="store_true", help="Run ETL in a loop")
    args = parser.parse_args()

    await init_db()

    async with aiohttp.ClientSession() as session:
        if args.once:
            await run_pipeline(session)
        elif args.daemon:
            while True:
                await run_pipeline(session)
                logger.info(f"Sleeping for {INTERVAL_SECONDS} seconds...")
                await asyncio.sleep(INTERVAL_SECONDS)
    
    await engine.dispose()

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        logger.info("Pipeline stopped by user.")