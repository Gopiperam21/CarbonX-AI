# CarbonX-AI

AI-powered carbon credit trading and industrial pollution monitoring platform built as a MERN monorepo.

## Overview

This project combines:
- Real-time IoT emission monitoring
- Carbon credit calculation and reporting
- AI sustainability advisor stubs for Gemini integration
- Pollution forecasting and analytics
- Public transparency portal and compliance reports
- Blockchain-ready carbon passport and marketplace endpoints

## Structure

- `server/` - Node.js + Express API, MongoDB models, analytics and AI stubs
- `client/` - React + Vite dashboard, public portal, and reporting UI

## Requirements

### Core requirements
- Real-time emission monitoring for CO₂, SO₂, NO₂, PM2.5, PM10
- Industry-level self-checks so each facility can verify its own emissions and compliance
- Carbon credit calculation, monthly/yearly reports, and reduction tracking
- Smart alerts with email/SMS-ready notifications and compliance warnings
- AI sustainability advisor for reduction recommendations and green energy planning
- Public transparency portal with pollution comparisons and marketplace listings
- Automated compliance reports and audit documentation templates

### Advanced future capabilities
- Blockchain carbon passport and verified credit transactions
- Satellite and drone verification for emissions and land-use changes
- Predictive pollution forecasting and carbon demand modeling
- Digital twin simulation for industry impact testing
- Supply chain carbon tracking and circular economy metrics
- ESG dashboard with environmental, social, and governance indicators
- Water pollution monitoring and wastewater / resource recovery analytics

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Copy `server/.env.example` to `server/.env` and set your values.

3. Seed demo data (optional but recommended):

```bash
cd server && npm run seed
```

4. Configure Google API access:

- Add `GOOGLE_API_KEY` to `server/.env`
- If you do not have a Google API key yet, set `GEMINI_API_KEY` instead or keep the AI advisor in fallback mode

5. Test your Atlas connection:

```bash
cd server && node testConnection.js
```

6. Start the app:

```bash
npm run dev
```

## Future Expansion

This skeleton is designed for rapid extension to:
- satellite pollution verification
- blockchain carbon credit trading
- digital twin simulation
- drone inspection feeds
- water pollution monitoring and circular economy tracking
