// demo.ts — deterministic offline demo: 8 fictional parcels, fixed date.
import { analisar } from "./floresta.ts";
import type { Analise, ParcelaEntrada } from "./floresta.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const PARCELAS_DEMO: ParcelaEntrada[] = [
  { id: "A1", name: "North Ridge", areaHa: 420, canopyCoverPct: 88, humidityPct: 76, temperatureC: 24, ndvi: 0.79, rainfallMm30d: 96, previousCanopyCoverPct: 87, previousNdvi: 0.77 },
  { id: "A2", name: "River Bend", areaHa: 310, canopyCoverPct: 81, humidityPct: 82, temperatureC: 25, ndvi: 0.74, rainfallMm30d: 110, previousCanopyCoverPct: 82, previousNdvi: 0.75 },
  { id: "B1", name: "Dry Plateau", areaHa: 540, canopyCoverPct: 58, humidityPct: 31, temperatureC: 36, ndvi: 0.41, rainfallMm30d: 9, previousCanopyCoverPct: 61, previousNdvi: 0.45 },
  { id: "B2", name: "Ember Slope", areaHa: 260, canopyCoverPct: 52, humidityPct: 22, temperatureC: 39, ndvi: 0.33, rainfallMm30d: 4, smokeDetected: true, previousCanopyCoverPct: 55, previousNdvi: 0.38 },
  { id: "C1", name: "New Clearing", areaHa: 380, canopyCoverPct: 47, humidityPct: 55, temperatureC: 29, ndvi: 0.36, rainfallMm30d: 58, clearedHa30d: 26, previousCanopyCoverPct: 63, previousNdvi: 0.58 },
  { id: "C2", name: "Young Regrowth", areaHa: 190, canopyCoverPct: 44, humidityPct: 68, temperatureC: 26, ndvi: 0.52, rainfallMm30d: 84, previousCanopyCoverPct: 38, previousNdvi: 0.43 },
  { id: "D1", name: "Old Growth Core", areaHa: 720, canopyCoverPct: 93, humidityPct: 79, temperatureC: 23, ndvi: 0.84, rainfallMm30d: 102, previousCanopyCoverPct: 93, previousNdvi: 0.84 },
  { id: "D2", name: "Edge Fragment", areaHa: 150, canopyCoverPct: 39, humidityPct: 38, temperatureC: 33, ndvi: 0.29, rainfallMm30d: 21, clearedHa30d: 3, previousCanopyCoverPct: 45, previousNdvi: 0.36 },
];

export function executarDemo(): Analise {
  return analisar(PARCELAS_DEMO, DATA_REFERENCIA);
}

export function relatorioDemo(a: Analise = executarDemo(), titulo = "demo (fictional parcels)"): string {
  const s = a.summary;
  const lines = [
    `ARA 1005 Forest Monitor — ${titulo} (${s.referenceDate})`,
    `Parcels: ${s.parcelCount} · Area: ${s.totalAreaHa} ha · Area-weighted health: ${s.areaWeightedHealth}/100`,
    `Bands: healthy ${s.bands.healthy} · watch ${s.bands.watch} · stressed ${s.bands.stressed} · critical ${s.bands.critical}`,
    "",
    "Parcels (health / fire risk / trend):",
    ...a.parcels.map((p) =>
      `  ${p.id.padEnd(3)} ${p.name.padEnd(16)} health ${String(p.healthIndex).padStart(6)}  fire ${String(p.fireRisk).padStart(6)}  ${p.band.padEnd(8)} ${p.trend}`),
    "",
    `Alerts: ${a.alerts.length} (critical ${s.alertCounts.critical}, high ${s.alertCounts.high}, medium ${s.alertCounts.medium}, low ${s.alertCounts.low})`,
    ...a.alerts.map((al) => `  [${al.severity}] ${al.parcelId} ${al.type} score=${al.score} ${al.detail}`),
    "",
    `Highest fire risk: ${s.highestRiskParcelId} · Healthiest: ${s.healthiestParcelId}`,
    `Recommendations: ${s.recommendations.join(", ")}`,
    "Note: indicators supplied by you (fictional in the demo) — this",
    "does not replace official satellite monitoring, fire services",
    "or environmental agencies.",
  ];
  return lines.join("\n") + "\n";
}
