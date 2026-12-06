CREATE TABLE IF NOT EXISTS crypto_prices (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMPTZ NOT NULL,
    currency VARCHAR(50) NOT NULL,
    price_usd NUMERIC(18, 8) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT uq_crypto_prices_timestamp_currency UNIQUE (timestamp, currency)
);

CREATE INDEX IF NOT EXISTS idx_crypto_prices_currency_time 
ON crypto_prices (currency, timestamp DESC);