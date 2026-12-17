# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1005 Forest Monitor (Monitor de Florestas), family
  10xx Mundo Físico & Ambiente.
- Health index per parcel (canopy, NDVI, humidity, thermal comfort),
  fire/drought/deforestation/heat alerts with severity and risk score,
  trend from previous canopy/NDVI, area-weighted summary and
  recommendations.
- CLI: `demo`, `analyze <parcels.json>`, `grafico`, `serve`, `--version`.
- Local API on 127.0.0.1:10050 (`/api/health`, `/api/demo`,
  `POST /api/analyze`) and a trilingual watchtower page (EN default,
  PT, ES) with a saved language preference.
- Deterministic demo (8 fictional parcels, 2026-12-17) and chart.
