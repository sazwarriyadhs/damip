 <div align="center">
  <img src="apps/web/public/damip_logo.png" alt="DAMIP Logo" width="120"/>
  <h1>DAMIP — Digital Asset Market Intelligence Platform</h1>
  <p><strong>The Intelligence Layer for Digital Asset Markets.</strong></p>
  <p>A unified intelligence platform for digital asset markets, starting with Counter-Strike 2 (CS2) skin market intelligence.</p>

  [![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
  [![Go](https://img.shields.io/badge/Go-1.25-00ADD8?logo=go)](https://go.dev/)
  [![Python](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python)](https://www.python.org/)
  [![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
  [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?logo=postgresql)](https://www.postgresql.org/)
  [![Redis](https://img.shields.io/badge/Redis-Enabled-DC382D?logo=redis)](https://redis.io/)
  [![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?logo=docker)](https://www.docker.com/)

  <p>
    <a href="https://damip-web.vercel.app/">Live Demo</a> ·
    <a href="https://github.com/sazwarriyadhs/damip">GitHub Repository</a>
  </p>
</div>

---

## 📖 Overview

**DAMIP (Digital Asset Market Intelligence Platform)** is a modular technology platform designed to explore how fragmented digital asset marketplaces can be transformed into a unified market intelligence environment.

Initially focused on **CS2 (Counter-Strike 2) skins**, DAMIP demonstrates an extensible architecture for aggregating, normalizing, analyzing, and interpreting digital asset market information.

The platform goes beyond conventional price comparison by introducing an intelligence layer focused on:

- Cross-marketplace price intelligence.
- Estimated fair value analysis.
- Price spread and arbitrage opportunity identification.
- Market liquidity and risk indicators.
- Pricing anomaly detection.
- Asset-level market intelligence.
- Data source and pipeline monitoring.

The broader architectural vision is to extend this intelligence framework to other digital asset categories, including NFTs, gaming assets, and virtual goods.

**DAMIP is designed to complement digital asset aggregation platforms by adding an intelligence layer above market discovery and price comparison.**

## 🎯 Vision & Positioning

Digital asset marketplaces are fragmented across different platforms, pricing structures, item representations, and liquidity conditions.

Aggregation provides market visibility. Intelligence provides market understanding.

DAMIP explores the infrastructure required to move from simple price discovery toward deeper market analysis and decision support.

Its long-term direction is to provide a unified intelligence framework that can support:

- Digital asset valuation.
- Cross-marketplace market analysis.
- Pricing and liquidity intelligence.
- Market opportunity discovery.
- Risk and anomaly monitoring.
- Integration with external aggregation platforms.

**The ambition: Build the intelligence infrastructure behind the next generation of digital asset markets.**

## 🚀 Key Features

### 1. Market Overview
- Unified dashboard for tracked digital assets.
- Marketplace overview and market activity indicators.
- Aggregated market metrics.
- Asset and marketplace monitoring.

### 2. Price Intelligence
- Cross-marketplace price comparison.
- Lowest and highest observed price analysis.
- Price spread calculations.
- Estimated fair value indicators.
- Asset-level pricing insights.

### 3. Opportunity & Anomaly Detection
- Rule-based opportunity identification.
- Configurable spread thresholds.
- Unusual price deviation indicators.
- Potential arbitrage signal generation.
- Market discrepancy analysis.

### 4. Liquidity Intelligence
- Liquidity scoring concepts.
- Bid/ask spread analysis.
- Market depth indicators.
- Liquidity and execution risk assessment.

### 5. Asset Intelligence
- Asset-level market analysis.
- CS2 skin market intelligence.
- Wear, float, pattern, and StatTrak™ filtering architecture (roadmap).
- Extensible asset classification and normalization concepts.

### 6. Data Sources Monitoring
- Data source registry.
- Pipeline status monitoring.
- Data normalization tracking.
- Data freshness indicators.
- Data quality monitoring concepts.

### 7. SkinScanner AI — Integration Demonstration
A dedicated dashboard module demonstrating how DAMIP's intelligence capabilities could complement an existing digital asset aggregation platform such as **Skinscanner.gg**.

Potential capabilities include:

- Additional fair value intelligence.
- Cross-marketplace spread analysis.
- Asset-level market insights.
- Opportunity and anomaly signals.
- Liquidity and market risk indicators.

This module is an integration concept and simulated demonstration. It does not represent an existing Skinscanner.gg integration, endorsement, or commercial partnership.

## 🧠 Intelligence Engine

DAMIP introduces an intelligence layer designed to transform normalized market information into actionable insights.

The current demonstration includes simulated market data and rule-based analytical workflows.

| Intelligence Capability | Description |
|---|---|
| Fair Value Estimation | Estimated asset value based on available pricing inputs |
| Spread Analysis | Price discrepancy analysis across marketplace data |
| Opportunity Detection | Identification of configurable high-spread signals |
| Anomaly Detection | Detection of unusual pricing deviations |
| Liquidity Analysis | Liquidity and market depth indicators |
| Risk Intelligence | Market and execution risk assessment concepts |

The current implementation demonstrates analytical workflows rather than claiming production-grade machine learning.

Future development opportunities include statistical valuation models, predictive analytics, machine learning, and more advanced market intelligence.

## 🏗️ System Architecture

DAMIP follows a modular, containerized microservices architecture designed for extensibility and independent service development.

```text
+------------------------------------------------------------------+
|                       DAMIP WEB PLATFORM                         |
|                                                                  |
|                Next.js / React / TypeScript                      |
|                                                                  |
|  Market Overview | Asset Intelligence | Market Analytics        |
|  Liquidity       | Signals             | SkinScanner AI          |
+------------------------------+-----------------------------------+
                               |
                     REST API / HTTP
                               |
                               v
+------------------------------------------------------------------+
|                         GO API CORE                              |
|                                                                  |
|                    Gateway & Core Services                       |
|                                                                  |
|  Overview | Assets | Marketplaces | Portfolio | Signals          |
|  Liquidity Intelligence | Data Sources | Settings                 |
+------------------------------+-----------------------------------+
                               |
                    Internal HTTP / API
                               |
                               v
+------------------------------------------------------------------+
|                    PYTHON INTELLIGENCE SERVICE                   |
|                                                                  |
|                         FastAPI                                  |
|                                                                  |
|  Market Analysis | Fair Value | Spread Analysis                  |
|  Opportunity Detection | Anomaly Detection | Liquidity           |
+------------------------------+-----------------------------------+
                               |
                  +------------+------------+
                  |                         |
                  v                         v
+---------------------------+  +---------------------------+
|       PostgreSQL          |  |          Redis            |
|                           |  |                           |
| Market Data               |  | Caching                   |
| Asset Records             |  | Queue Infrastructure      |
| Historical Data           |  | Fast Data Access          |
| Analytics Storage         |  |                           |
+---------------------------+  +---------------------------+
```

The diagram represents the intended service architecture. Individual database and service integrations are being developed and validated incrementally; the current Go API demonstration uses simulated responses.

### Architecture Principles

- **Modularity:** Independent application and service components.
- **Extensibility:** Designed to accommodate additional asset categories and data sources.
- **Separation of Concerns:** Frontend, API, and intelligence responsibilities are separated.
- **Scalability:** Containerized services provide a foundation for horizontal scaling.
- **Interoperability:** API-oriented architecture for potential third-party integrations.
- **Data Normalization:** Common data structures for heterogeneous marketplace information.

## 🛠️ Technology Stack

| Component | Technology | Responsibility |
|---|---|---|
| Web Frontend | Next.js 16 | Application interface |
| UI Framework | React 19 | Interactive components |
| Language | TypeScript | Frontend development |
| Core API | Go 1.25 | API gateway and core services |
| Intelligence API | Python / FastAPI | Analytical service |
| Database | PostgreSQL | Relational data infrastructure |
| Cache | Redis | Caching and queue infrastructure |
| Containerization | Docker | Service packaging |
| Deployment | Vercel / Docker-ready services | Application hosting |

## 🔌 API Architecture

The Go API provides a REST-oriented interface for the DAMIP application.

Current API endpoint structure:

| Endpoint | Purpose |
|---|---|
| `GET /health` | Service health |
| `GET /api/v1/overview` | Market overview |
| `GET /api/v1/assets` | Asset information |
| `GET /api/v1/marketplaces` | Marketplace registry |
| `GET /api/v1/marketplace-intelligence` | Marketplace analytics |
| `GET /api/v1/liquidity-intelligence` | Liquidity analysis |
| `GET /api/v1/signals` | Market signals |
| `GET /api/v1/portfolio` | Portfolio overview |
| `GET /api/v1/data-sources` | Data source monitoring |
| `GET /api/v1/settings` | Application settings |

The API currently returns simulated demonstration data.

## 📊 Data & Marketplace Strategy

DAMIP is designed around the principle that different marketplaces require a common analytical representation.

A future ingestion and normalization pipeline will support:

1. Marketplace data acquisition.
2. Asset identification and matching.
3. Data normalization.
4. Price and market metric calculation.
5. Data quality validation.
6. Historical data storage.
7. Intelligence processing.
8. API delivery to consuming applications.

### Marketplace Expansion

The architecture is intended to support multiple marketplace connectors.

Future connector development will depend on:

- Marketplace API availability.
- Data access permissions.
- Rate limits and usage policies.
- Data quality and consistency.
- Commercial and technical integration requirements.

No claim of active connectivity to 30+ marketplaces is made at this demonstration stage.

## 🤝 Potential Collaboration with Digital Asset Platforms

DAMIP is being developed with an interest in the emerging digital asset aggregation ecosystem.

One potential direction is collaboration with platforms focused on unified digital asset discovery and marketplace comparison.

For platforms such as **Skinscanner.gg**, DAMIP explores the possibility of providing complementary capabilities through a dedicated intelligence layer.

Potential collaboration areas:

- Market data architecture.
- Marketplace connector development.
- Cross-marketplace asset normalization.
- Fair value and valuation intelligence.
- Liquidity and market risk analytics.
- Opportunity and anomaly detection.
- Intelligence API integration.
- Scalable data processing architecture.

The objective is not to duplicate existing marketplace aggregation functionality, but to explore how deeper market intelligence could enhance it.

## 🖥️ Live Demonstration

**Explore DAMIP:**

- Web Application: https://damip-web.vercel.app/
- Source Code: https://github.com/sazwarriyadhs/damip

The public web application demonstrates the current dashboard and application modules.

The current demonstration environment uses simulated market and intelligence data. Live marketplace integrations and production data pipelines are future development stages.

## 🗺️ Development Roadmap

### Phase 1 — Platform Foundation
- [x] Core web application.
- [x] Modular dashboard architecture.
- [x] Go API service.
- [x] Python FastAPI intelligence service foundation.
- [x] PostgreSQL and Redis infrastructure setup.
- [x] Docker-based API packaging.
- [x] Simulated market intelligence workflows.

### Phase 2 — Data Infrastructure
- [ ] Live marketplace data connectors.
- [ ] Asset identification and matching.
- [ ] Marketplace normalization pipeline.
- [ ] Historical pricing data.
- [ ] Data freshness and quality validation.

### Phase 3 — Advanced Intelligence
- [ ] Advanced fair value models.
- [ ] Statistical pricing analysis.
- [ ] Predictive market analytics.
- [ ] Advanced anomaly detection.
- [ ] Improved liquidity and risk models.

### Phase 4 — Ecosystem Integration
- [ ] External intelligence API.
- [ ] Third-party platform integration.
- [ ] Marketplace intelligence partnerships.
- [ ] Expanded digital asset coverage.
- [ ] Production-grade infrastructure and monitoring.

## 🔐 Development & Deployment

DAMIP is structured around independently deployable services and container-ready components.

The current Go API includes a Dockerfile and is prepared for container deployment.

The frontend is deployed separately on Vercel.

The broader deployment architecture is intended to support:

- Containerized Go API.
- Python intelligence service.
- PostgreSQL database.
- Redis infrastructure.
- Independent service configuration.
- Environment-based API endpoints.

Deployment and production integration are being developed incrementally.

## 📌 Project Status & Transparency

DAMIP is an actively developed technology demonstration.

The current implementation includes a working web application, modular service architecture, Go REST API, Python intelligence service foundation, and simulated market analytics.

The following distinctions are important:

- Demonstration analytics are not equivalent to production-trained AI.
- Simulated marketplace information is not verified live marketplace data.
- The SkinScanner AI module is an integration demonstration, not an existing partnership.
- Production marketplace connectors and external platform integrations remain development objectives.

This distinction ensures that the technical capabilities and development roadmap are represented transparently.

## 👨‍💻 About the Project

DAMIP is independently architected and developed by **Azwar Riyadh Subarkah**, a Senior Software Engineer and Solution Architect with experience in enterprise platforms, distributed systems, API architecture, data engineering, and AI-oriented applications.

The project explores the intersection of:

- Digital asset markets.
- Marketplace aggregation.
- Software architecture.
- Data intelligence.
- AI-assisted analytics.
- Scalable platform engineering.

The focus is on building practical technology foundations that can evolve into production-ready digital asset intelligence infrastructure.

## 🌐 Long-Term Vision

**Market aggregation tells us where assets are available. Market intelligence helps us understand what those assets are worth, how markets behave, and where opportunities may exist.**

DAMIP explores the next layer of digital asset infrastructure: an extensible intelligence platform that can support multiple marketplaces, asset categories, and ecosystem integrations.

---

<div align="center">

  **DAMIP — Digital Asset Market Intelligence Platform**

  *The Intelligence Layer for Digital Asset Markets.*

  Built to explore what comes after digital asset aggregation.

</div>
