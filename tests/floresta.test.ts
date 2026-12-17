import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, indiceSaude, riscoFogo, faixaDe, ErroFloresta } from "../src/floresta.ts";
import { executarDemo, PARCELAS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const base = { id: "X", name: "X", areaHa: 100, canopyCoverPct: 90, humidityPct: 80, temperatureC: 24, ndvi: 0.8, rainfallMm30d: 100 };

test("healthy parcel scores high, degraded parcel scores low", () => {
  assert.ok(indiceSaude(base) >= 90);
  const bad = { ...base, canopyCoverPct: 20, humidityPct: 15, temperatureC: 41, ndvi: 0.05 };
  assert.ok(indiceSaude(bad) < 35);
  assert.equal(faixaDe(indiceSaude(base)), "healthy");
  assert.equal(faixaDe(indiceSaude(bad)), "critical");
});

test("fire risk rises with heat, dryness and smoke", () => {
  assert.ok(riscoFogo(base) < 10);
  const hot = { ...base, temperatureC: 39, humidityPct: 20, rainfallMm30d: 2 };
  assert.ok(riscoFogo(hot) >= 55);
  assert.ok(riscoFogo({ ...hot, smokeDetected: true }) > riscoFogo(hot));
});

test("demo: 8 parcels, summary consistent, alerts sorted by severity", () => {
  const a = executarDemo();
  assert.equal(a.summary.parcelCount, 8);
  assert.equal(a.summary.referenceDate, "2026-12-17");
  const bands = Object.values(a.summary.bands).reduce((s, v) => s + v, 0);
  assert.equal(bands, 8);
  assert.equal(a.summary.totalAreaHa, PARCELAS_DEMO.reduce((s, p) => s + p.areaHa, 0));
  assert.ok(a.summary.areaWeightedHealth > 0 && a.summary.areaWeightedHealth <= 100);
  assert.equal(a.alerts[0].severity, "critical");
  assert.equal(a.summary.highestRiskParcelId, "B2"); // smoke + heat + dryness
  assert.equal(a.summary.healthiestParcelId, "D1");
});

test("alert rules: fire, drought and deforestation fire on demo parcels", () => {
  const a = executarDemo();
  const byParcel = (id: string) => a.parcels.find((p) => p.id === id)!.alerts.map((x) => x.type);
  assert.ok(byParcel("B2").includes("fire"));
  assert.ok(byParcel("B1").includes("drought"));
  assert.ok(byParcel("C1").includes("deforestation"));
  assert.deepEqual(byParcel("D1"), []);
  assert.ok(a.summary.recommendations.includes("verify-fire-on-site"));
  assert.ok(a.summary.recommendations.includes("inspect-cleared-areas"));
});

test("trend from previous canopy/NDVI", () => {
  const a = executarDemo();
  assert.equal(a.parcels.find((p) => p.id === "C2")!.trend, "improving");
  assert.equal(a.parcels.find((p) => p.id === "C1")!.trend, "declining");
  assert.equal(a.parcels.find((p) => p.id === "D1")!.trend, "stable");
  const noHistory = analisar([{ ...base }]);
  assert.equal(noHistory.parcels[0].trend, "unknown");
});

test("validation rejects bad input with clear errors", () => {
  assert.throws(() => analisar([]), ErroFloresta);
  assert.throws(() => analisar([{ ...base, canopyCoverPct: 140 }]), /canopyCoverPct/);
  assert.throws(() => analisar([{ ...base, ndvi: 2 }]), /ndvi/);
  assert.throws(() => analisar([{ ...base, areaHa: 0 }]), /areaHa/);
  assert.throws(() => analisar([base, base]), /duplicate/);
  assert.throws(() => analisar([{ id: "Y" }]), ErroFloresta);
  assert.throws(() => analisar("nope"), ErroFloresta);
});

test("accepts {parcels:[...]} wrapper and is deterministic", () => {
  const a = analisar({ parcels: PARCELAS_DEMO });
  const b = analisar({ parcels: PARCELAS_DEMO });
  assert.deepEqual(a, b);
});

test("grafico is deterministic SVG with parcel ids", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  for (const p of PARCELAS_DEMO) assert.ok(svg.includes(p.id));
});
