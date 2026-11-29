CREATE TABLE IF NOT EXISTS assets (
    id BIGSERIAL PRIMARY KEY,
    external_key VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL DEFAULT 'CS2',
    attributes JSONB NOT NULL DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS marketplaces (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL UNIQUE,
    website_url TEXT,
    status VARCHAR(30) NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS asset_prices (
    id BIGSERIAL PRIMARY KEY,
    asset_id BIGINT NOT NULL REFERENCES assets(id),
    marketplace_id BIGINT NOT NULL REFERENCES marketplaces(id),
    price NUMERIC(18, 4) NOT NULL,
    currency VARCHAR(10) NOT NULL DEFAULT 'USD',
    observed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    source_status VARCHAR(30) NOT NULL DEFAULT 'demo'
);

CREATE INDEX IF NOT EXISTS idx_asset_prices_asset_time
ON asset_prices(asset_id, observed_at DESC);

CREATE INDEX IF NOT EXISTS idx_asset_prices_marketplace_time
ON asset_prices(marketplace_id, observed_at DESC);
