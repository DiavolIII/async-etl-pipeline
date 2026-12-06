from pydantic import BaseModel, Field, ValidationError
from datetime import datetime, timezone
import decimal
from typing import List
import logging

logger = logging.getLogger(__name__)

class PriceRecord(BaseModel):
    timestamp: datetime
    currency: str
    price_usd: decimal.Decimal = Field(..., gt=0)

def transform(raw_data: dict) -> List[PriceRecord]:
    timestamp = datetime.now(timezone.utc)
    records = []

    for currency, price_info in raw_data.items():
        if "usd" not in price_info:
            continue
        
        try:
            record = PriceRecord(
                timestamp=timestamp,
                currency=currency.upper(),
                price_usd=decimal.Decimal(str(price_info["usd"]))
            )
            records.append(record)
        except ValidationError as e:
            logger.error(f"Validation failed for {currency}: {e}")
    
    logger.info(f"Transformed {len(records)} records.")
    return records