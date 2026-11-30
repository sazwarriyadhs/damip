<div align="center">
  <img src="apps/web/public/damip_logo.png" alt="DAMIP Logo" width="120"/>
  <h1>DAMIP — Digital Asset Market Intelligence Platform</h1>
  <p><strong>A unified intelligence layer for digital asset markets, starting with CS2 skin aggregation.</strong></p>

  [![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
  [![Go](https://img.shields.io/badge/Go-1.21+-00ADD8?logo=go)](https://go.dev/)
  [![Python](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python)](https://www.python.org/)
  [![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
  [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?logo=postgresql)](https://www.postgresql.org/)
  [![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?logo=docker)](https://www.docker.com/)
</div>

---

## 📖 Overview

**DAMIP** (Digital Asset Market Intelligence Platform) is a demonstration platform designed to aggregate, normalize, and analyze digital asset pricing data across multiple marketplaces. 

While initially focused on **CS2 (Counter-Strike 2) skin markets** as a proof of concept, the architecture is built to be extensible to broader digital assets (NFTs, in-game items, etc.).

The platform goes beyond simple price comparison by introducing an **AI-powered Intelligence Engine** that calculates estimated fair value, detects arbitrage opportunities (spreads), and flags price anomalies.

## 🚀 Key Features (Demo Scope)

*   **Market Overview:** Aggregated view of tracked assets and marketplaces.
*   **Price Intelligence:** Cross-marketplace comparison, lowest/highest spread detection, and estimated fair value calculation.
*   **Opportunity & Anomaly Detection:** Rule-based AI analytics to flag high-spread opportunities (e.g., >7%) and unusual price deviations.
*   **Data Sources Monitoring:** Pipeline status, normalization tracking, and data freshness monitoring to ensure data quality.
*   **SkinScanner AI Integration (Simulated):** A dedicated dashboard module demonstrating how DAMIP's intelligence layer can integrate with existing aggregators like Skinscanner.gg.
*   **Advanced Asset Filtering (Roadmap):** Designed to support wear, float, pattern, and StatTrak™ filters for precise asset valuation.
*   **Cross-Marketplace Arbitrage:** Detects price discrepancies (spreads) between marketplaces to identify buying/selling opportunities.
*   **Scalable Ingestion:** Architecture built to normalize and process data from 30+ marketplaces simultaneously.

## 🏗️ Architecture

DAMIP is built on a scalable, containerized microservices architecture:

```text
+-------------------+       +-------------------+       +-------------------+
|                   |       |                   |       |                   |
|   Next.js Web     | ----> |     Go API        | ----> |  PostgreSQL       |
|   (Frontend)      |       |  (Gateway & Core) |       |  (Asset History)  |
|                   |       |                   |       |                   |
+---------+---------+       +---------+---------+       +-------------------+
          |                           |
          |                           | (Internal RPC/HTTP)
          |                           v
          |                 +-------------------+       +-------------------+
          |                 |                   |       |                   |
          +---------------> |  Python FastAPI   | ----> |  Redis            |
                            |  (AI Intelligence)|       |  (Caching)        |
                            +-------------------+       +-------------------+
