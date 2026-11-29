# Platform Architecture

## Core components

- Web: Next.js intelligence dashboard.
- API: Go REST API and domain services.
- Ingestion: marketplace connector and normalisation workers.
- Intelligence: Python analytics and AI service.
- Storage: PostgreSQL for assets and price history.
- Cache: Redis for hot data and short-lived results.

## Data flow

Marketplace sources
    -> Ingestion connectors
    -> Normalisation and validation
    -> PostgreSQL / Redis
    -> Go API
    -> Web dashboard

Python intelligence services consume validated market data to calculate
analytics such as price dispersion, volatility and anomaly indicators.

## Demo boundary

Initial demonstration uses synthetic or authorised sample data.
No internal Skinscanner systems or private APIs are assumed.
