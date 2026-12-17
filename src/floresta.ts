// floresta.ts — core of ARA 1005 Forest Monitor.
// Pure, deterministic, offline. Turns parcel indicators supplied by the
// user (canopy cover, humidity, temperature, NDVI-like vegetation index,
// recent rainfall, smoke flag, cleared area) into a health index, alerts
// (fire / drought / deforestation) with severity, trend and area summary.
// It does NOT observe the forest: no satellite, no sensor network, no
// official data. It only reasons over the numbers it is given.

export type Severidade = "critical" | "high" | "medium" | "low";
export type TipoAlerta = "fire" | "drought" | "deforestation" | "heat";
export type Tendencia = "improving" | "stable" | "declining" | "unknown";
export type Faixa = "healthy" | "watch" | "stressed" | "critical";

export interface ParcelaEntrada {
  id: string;
  name: string;
  areaHa: number;
  canopyCoverPct: number; // 0..100
  humidityPct: number; // 0..100 relative humidity / soil moisture proxy
  temperatureC: number;
  ndvi: number; // -1..1 vegetation index (user-supplied, fictional in demo)
  rainfallMm30d?: number;
  smokeDetected?: boolean;
  clearedHa30d?: number;
  previousCanopyCoverPct?: number;
  previousNdvi?: number;
}

export interface Alerta {
  parcelId: string;
  type: TipoAlerta;
  severity: Severidade;
  score: number; // 0..100 risk score driving the severity
  detail: string; // stable machine-readable detail code + numbers
}

export interface ParcelaAnalisada {
  id: string;
  name: string;
  areaHa: number;
  healthIndex: number; // 0..100
  band: Faixa;
  fireRisk: number; // 0..100
  trend: Tendencia;
  canopyDeltaPp: number | null;
  ndviDelta: number | null;
  alerts: Alerta[];
}

export interface Resumo {
  referenceDate: string;
  parcelCount: number;
  totalAreaHa: number;
  areaWeightedHealth: number;
  meanHealth: number;
  bands: Record<Faixa, number>;
  alertCounts: Record<Severidade, number>;
  alertsByType: Record<TipoAlerta, number>;
  highestRiskParcelId: string | null;
  healthiestParcelId: string | null;
  recommendations: string[];
}

export interface Analise {
  parcels: ParcelaAnalisada[];
  alerts: Alerta[]; // all alerts, most severe first
  summary: Resumo;
}

export class ErroFloresta extends Error {}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const round2 = (v: number) => Math.round(v * 100) / 100;

function numero(v: unknown, campo: string, id: string): number {
  if (typeof v !== "number" || !Number.isFinite(v)) {
    throw new ErroFloresta(`parcel ${id}: field "${campo}" must be a finite number`);
  }
  return v;
}

export function validarParcela(raw: unknown, indice = 0): ParcelaEntrada {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    throw new ErroFloresta(`parcel at index ${indice} must be an object`);
  }
  const p = raw as Record<string, unknown>;
  const id = typeof p.id === "string" && p.id.trim() ? p.id.trim() : `P${indice + 1}`;
  const name = typeof p.name === "string" && p.name.trim() ? p.name.trim() : id;
  const areaHa = numero(p.areaHa, "areaHa", id);
  const canopyCoverPct = numero(p.canopyCoverPct, "canopyCoverPct", id);
  const humidityPct = numero(p.humidityPct, "humidityPct", id);
  const temperatureC = numero(p.temperatureC, "temperatureC", id);
  const ndvi = numero(p.ndvi, "ndvi", id);
  if (areaHa <= 0) throw new ErroFloresta(`parcel ${id}: areaHa must be > 0`);
  if (canopyCoverPct < 0 || canopyCoverPct > 100)
    throw new ErroFloresta(`parcel ${id}: canopyCoverPct must be 0..100`);
  if (humidityPct < 0 || humidityPct > 100)
    throw new ErroFloresta(`parcel ${id}: humidityPct must be 0..100`);
  if (temperatureC < -30 || temperatureC > 60)
    throw new ErroFloresta(`parcel ${id}: temperatureC must be -30..60`);
  if (ndvi < -1 || ndvi > 1) throw new ErroFloresta(`parcel ${id}: ndvi must be -1..1`);
  const opt = (campo: string): number | undefined =>
    p[campo] === undefined ? undefined : numero(p[campo], campo, id);
  const rainfallMm30d = opt("rainfallMm30d");
  const clearedHa30d = opt("clearedHa30d");
  const previousCanopyCoverPct = opt("previousCanopyCoverPct");
  const previousNdvi = opt("previousNdvi");
  if (rainfallMm30d !== undefined && rainfallMm30d < 0)
    throw new ErroFloresta(`parcel ${id}: rainfallMm30d must be >= 0`);
  if (clearedHa30d !== undefined && (clearedHa30d < 0 || clearedHa30d > areaHa))
    throw new ErroFloresta(`parcel ${id}: clearedHa30d must be 0..areaHa`);
  if (previousCanopyCoverPct !== undefined && (previousCanopyCoverPct < 0 || previousCanopyCoverPct > 100))
    throw new ErroFloresta(`parcel ${id}: previousCanopyCoverPct must be 0..100`);
  if (previousNdvi !== undefined && (previousNdvi < -1 || previousNdvi > 1))
    throw new ErroFloresta(`parcel ${id}: previousNdvi must be -1..1`);
  return {
    id, name, areaHa, canopyCoverPct, humidityPct, temperatureC, ndvi,
    rainfallMm30d, clearedHa30d, previousCanopyCoverPct, previousNdvi,
    smokeDetected: p.smokeDetected === true,
  };
}

/** Health index 0..100: canopy 35 + NDVI 30 + humidity 20 + thermal comfort 15. */
export function indiceSaude(p: ParcelaEntrada): number {
  const canopy = (p.canopyCoverPct / 100) * 35;
  const ndvi = clamp((p.ndvi + 0.2) / 1.0, 0, 1) * 30; // NDVI 0.8 saturates
  const humidity = clamp(p.humidityPct / 80, 0, 1) * 20; // 80% saturates
  // Thermal comfort: full marks 18..27°C, fading to zero at 5°C and 42°C.
  const t = p.temperatureC;
  const comfort = t >= 18 && t <= 27 ? 1 : t < 18 ? clamp((t - 5) / 13, 0, 1) : clamp((42 - t) / 15, 0, 1);
  return round2(clamp(canopy + ndvi + humidity + comfort * 15, 0, 100));
}

export function faixaDe(indice: number): Faixa {
  if (indice >= 75) return "healthy";
  if (indice >= 55) return "watch";
  if (indice >= 35) return "stressed";
  return "critical";
}

/** Fire risk 0..100 from heat, dryness, low rainfall and a smoke flag. */
export function riscoFogo(p: ParcelaEntrada): number {
  const heat = clamp((p.temperatureC - 24) / 18, 0, 1) * 40; // 42°C saturates
  const dryness = clamp((70 - p.humidityPct) / 70, 0, 1) * 40;
  const rain = p.rainfallMm30d === undefined ? 10 : clamp((60 - p.rainfallMm30d) / 60, 0, 1) * 20;
  const smoke = p.smokeDetected ? 25 : 0;
  return round2(clamp(heat + dryness + rain + smoke, 0, 100));
}

function severidade(score: number): Severidade {
  if (score >= 80) return "critical";
  if (score >= 60) return "high";
  if (score >= 40) return "medium";
  return "low";
}

export function alertasDaParcela(p: ParcelaEntrada): Alerta[] {
  const out: Alerta[] = [];
  const fire = riscoFogo(p);
  if (p.smokeDetected || fire >= 55) {
    const score = p.smokeDetected ? Math.max(fire, 85) : fire;
    out.push({ parcelId: p.id, type: "fire", severity: severidade(score), score,
      detail: `fireRisk=${fire} tempC=${p.temperatureC} humidityPct=${p.humidityPct} smoke=${p.smokeDetected === true}` });
  } else if (fire >= 40) {
    out.push({ parcelId: p.id, type: "heat", severity: severidade(fire), score: fire,
      detail: `fireRisk=${fire} tempC=${p.temperatureC} humidityPct=${p.humidityPct}` });
  }
  const rain = p.rainfallMm30d;
  if ((rain !== undefined && rain < 25 && p.humidityPct < 45) || p.humidityPct < 25) {
    const score = round2(clamp(
      (rain === undefined ? 30 : clamp((25 - rain) / 25, 0, 1) * 55) +
      clamp((45 - p.humidityPct) / 45, 0, 1) * 45, 0, 100));
    out.push({ parcelId: p.id, type: "drought", severity: severidade(score), score,
      detail: `rainfallMm30d=${rain ?? "n/a"} humidityPct=${p.humidityPct}` });
  }
  const canopyDrop = p.previousCanopyCoverPct === undefined
    ? null : round2(p.previousCanopyCoverPct - p.canopyCoverPct);
  const clearedPct = p.clearedHa30d === undefined ? 0 : (p.clearedHa30d / p.areaHa) * 100;
  if ((canopyDrop !== null && canopyDrop >= 3) || clearedPct >= 1) {
    const score = round2(clamp(
      (canopyDrop === null ? 0 : clamp(canopyDrop / 15, 0, 1) * 60) +
      clamp(clearedPct / 10, 0, 1) * 60, 0, 100));
    out.push({ parcelId: p.id, type: "deforestation", severity: severidade(score), score,
      detail: `canopyDropPp=${canopyDrop ?? "n/a"} clearedHa30d=${p.clearedHa30d ?? 0} clearedPct=${round2(clearedPct)}` });
  }
  return out.sort((a, b) => b.score - a.score);
}

export function tendencia(p: ParcelaEntrada): { trend: Tendencia; canopyDeltaPp: number | null; ndviDelta: number | null } {
  const canopyDeltaPp = p.previousCanopyCoverPct === undefined
    ? null : round2(p.canopyCoverPct - p.previousCanopyCoverPct);
  const ndviDelta = p.previousNdvi === undefined ? null : round2(p.ndvi - p.previousNdvi);
  if (canopyDeltaPp === null && ndviDelta === null)
    return { trend: "unknown", canopyDeltaPp, ndviDelta };
  const signal = (canopyDeltaPp ?? 0) / 5 + (ndviDelta ?? 0) / 0.1;
  const trend: Tendencia = signal >= 0.6 ? "improving" : signal <= -0.6 ? "declining" : "stable";
  return { trend, canopyDeltaPp, ndviDelta };
}

const ORDEM_SEV: Record<Severidade, number> = { critical: 0, high: 1, medium: 2, low: 3 };

export function analisar(entradas: unknown, referenceDate = "2026-12-17"): Analise {
  const lista = Array.isArray(entradas)
    ? entradas
    : (entradas as { parcels?: unknown })?.parcels;
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroFloresta('expected a non-empty array of parcels or {"parcels":[...]}');
  if (lista.length > 500) throw new ErroFloresta("at most 500 parcels per analysis");
  const parcelas = lista.map((r, i) => validarParcela(r, i));
  const ids = new Set<string>();
  for (const p of parcelas) {
    if (ids.has(p.id)) throw new ErroFloresta(`duplicate parcel id: ${p.id}`);
    ids.add(p.id);
  }
  const analisadas: ParcelaAnalisada[] = parcelas.map((p) => {
    const healthIndex = indiceSaude(p);
    const { trend, canopyDeltaPp, ndviDelta } = tendencia(p);
    return {
      id: p.id, name: p.name, areaHa: p.areaHa, healthIndex,
      band: faixaDe(healthIndex), fireRisk: riscoFogo(p), trend,
      canopyDeltaPp, ndviDelta, alerts: alertasDaParcela(p),
    };
  });
  const alerts = analisadas.flatMap((p) => p.alerts)
    .sort((a, b) => ORDEM_SEV[a.severity] - ORDEM_SEV[b.severity] || b.score - a.score || a.parcelId.localeCompare(b.parcelId));
  const totalAreaHa = round2(analisadas.reduce((s, p) => s + p.areaHa, 0));
  const areaWeightedHealth = round2(
    analisadas.reduce((s, p) => s + p.healthIndex * p.areaHa, 0) / totalAreaHa);
  const meanHealth = round2(analisadas.reduce((s, p) => s + p.healthIndex, 0) / analisadas.length);
  const bands: Record<Faixa, number> = { healthy: 0, watch: 0, stressed: 0, critical: 0 };
  for (const p of analisadas) bands[p.band]++;
  const alertCounts: Record<Severidade, number> = { critical: 0, high: 0, medium: 0, low: 0 };
  const alertsByType: Record<TipoAlerta, number> = { fire: 0, drought: 0, deforestation: 0, heat: 0 };
  for (const a of alerts) { alertCounts[a.severity]++; alertsByType[a.type]++; }
  const riskiest = [...analisadas].sort((a, b) => b.fireRisk - a.fireRisk || a.healthIndex - b.healthIndex)[0];
  const healthiest = [...analisadas].sort((a, b) => b.healthIndex - a.healthIndex)[0];
  const recommendations: string[] = [];
  if (alertCounts.critical > 0) recommendations.push("critical-alerts-first");
  if (alertsByType.fire > 0) recommendations.push("verify-fire-on-site");
  if (alertsByType.deforestation > 0) recommendations.push("inspect-cleared-areas");
  if (alertsByType.drought > 0) recommendations.push("watch-drought-parcels");
  if (analisadas.some((p) => p.trend === "declining")) recommendations.push("recheck-declining-trend");
  if (recommendations.length === 0) recommendations.push("keep-routine-monitoring");
  return {
    parcels: analisadas, alerts,
    summary: {
      referenceDate, parcelCount: analisadas.length, totalAreaHa,
      areaWeightedHealth, meanHealth, bands, alertCounts, alertsByType,
      highestRiskParcelId: riskiest?.id ?? null,
      healthiestParcelId: healthiest?.id ?? null, recommendations,
    },
  };
}
