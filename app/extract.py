import aiohttp
import logging
from tenacity import retry, stop_after_attempt, wait_exponential, retry_if_exception_type
from .config import API_URL

logger = logging.getLogger(__name__)

@retry(
    stop=stop_after_attempt(5),
    wait=wait_exponential(multiplier=1, min=2, max=10),
    retry=retry_if_exception_type((aiohttp.ClientError, TimeoutError)),
    reraise=True
)
async def fetch_prices(session: aiohttp.ClientSession) -> dict:
    logger.info(f"Fetching data from {API_URL}")
    async with session.get(API_URL, timeout=aiohttp.ClientTimeout(total=10)) as response:
        response.raise_for_status()
        return await response.json()