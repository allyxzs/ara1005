// pagina.ts — trilingual watchtower page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.

export const DICIONARIOS = {
  en: {
    title: "Forest Monitor",
    subtitle: "Watchtower for forest parcels: health, humidity and fire, drought and clearing alerts.",
    tower: "Observation tower · local only",
    parcels: "Forest parcels",
    summary: "Area summary",
    weightedHealth: "Area-weighted health",
    totalArea: "Total area",
    parcelCount: "Parcels watched",
    activeAlerts: "Active alerts",
    alerts: "Alerts",
    noAlerts: "No alerts for these parcels.",
    health: "Health",
    fireRisk: "Fire risk",
    canopy: "Canopy",
    humidity: "Humidity",
    temperature: "Temperature",
    ndvi: "NDVI",
    area: "Area",
    trend: "Trend",
    highestRisk: "Highest fire risk",
    healthiest: "Healthiest parcel",
    recommendations: "Recommended next steps",
    loadDemo: "Reload demo parcels",
    analyzeTitle: "Analyze your own parcel",
    analyzeHint: "Type indicators you measured or received; nothing leaves this machine.",
    fName: "Name", fArea: "Area (ha)", fCanopy: "Canopy cover (%)",
    fHumidity: "Humidity (%)", fTemp: "Temperature (°C)", fNdvi: "NDVI (-1 to 1)",
    fRain: "Rainfall 30 days (mm)", fSmoke: "Smoke detected",
    analyze: "Analyze parcel",
    result: "Result",
    error: "Could not analyze. Check the values and try again.",
    loading: "Loading demo parcels…",
    band_healthy: "Healthy", band_watch: "Watch", band_stressed: "Stressed", band_critical: "Critical",
    trend_improving: "Improving", trend_stable: "Stable", trend_declining: "Declining", trend_unknown: "No history",
    alert_fire: "Fire", alert_heat: "Heat", alert_drought: "Drought", alert_deforestation: "Deforestation",
    sev_critical: "Critical", sev_high: "High", sev_medium: "Medium", sev_low: "Low",
    rec_critical: "Handle critical alerts first.",
    rec_fire: "Verify fire alerts on site and contact local fire services if real.",
    rec_deforestation: "Inspect cleared areas and document what changed.",
    rec_drought: "Keep drought parcels under closer watch.",
    rec_declining: "Recheck parcels with a declining trend soon.",
    rec_routine: "Keep routine monitoring.",
    limits: "Honest limits: this tower only reasons over indicators you provide. It does not replace official satellite monitoring, fire services or environmental agencies, and the demo parcels are fictional.",
    footer: "ARA 1005 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
    score: "score",
  },
  pt: {
    title: "Monitor de Florestas",
    subtitle: "Torre de observação para parcelas florestais: saúde, umidade e alertas de fogo, seca e desmate.",
    tower: "Torre de observação · só local",
    parcels: "Parcelas florestais",
    summary: "Resumo da área",
    weightedHealth: "Saúde ponderada pela área",
    totalArea: "Área total",
    parcelCount: "Parcelas vigiadas",
    activeAlerts: "Alertas ativos",
    alerts: "Alertas",
    noAlerts: "Nenhum alerta para estas parcelas.",
    health: "Saúde",
    fireRisk: "Risco de fogo",
    canopy: "Cobertura",
    humidity: "Umidade",
    temperature: "Temperatura",
    ndvi: "NDVI",
    area: "Área",
    trend: "Tendência",
    highestRisk: "Maior risco de fogo",
    healthiest: "Parcela mais saudável",
    recommendations: "Próximos passos recomendados",
    loadDemo: "Recarregar parcelas da demo",
    analyzeTitle: "Analise sua própria parcela",
    analyzeHint: "Digite indicadores que você mediu ou recebeu; nada sai desta máquina.",
    fName: "Nome", fArea: "Área (ha)", fCanopy: "Cobertura de copa (%)",
    fHumidity: "Umidade (%)", fTemp: "Temperatura (°C)", fNdvi: "NDVI (-1 a 1)",
    fRain: "Chuva em 30 dias (mm)", fSmoke: "Fumaça detectada",
    analyze: "Analisar parcela",
    result: "Resultado",
    error: "Não foi possível analisar. Confira os valores e tente de novo.",
    loading: "Carregando parcelas da demo…",
    band_healthy: "Saudável", band_watch: "Atenção", band_stressed: "Estressada", band_critical: "Crítica",
    trend_improving: "Melhorando", trend_stable: "Estável", trend_declining: "Piorando", trend_unknown: "Sem histórico",
    alert_fire: "Fogo", alert_heat: "Calor", alert_drought: "Seca", alert_deforestation: "Desmate",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Médio", sev_low: "Baixo",
    rec_critical: "Trate os alertas críticos primeiro.",
    rec_fire: "Verifique os alertas de fogo no local e acione os bombeiros se for real.",
    rec_deforestation: "Inspecione as áreas desmatadas e documente o que mudou.",
    rec_drought: "Mantenha as parcelas em seca sob vigia mais próxima.",
    rec_declining: "Verifique novamente em breve as parcelas em tendência de piora.",
    rec_routine: "Mantenha o monitoramento de rotina.",
    limits: "Limites honestos: esta torre só raciocina sobre os indicadores que você fornece. Não substitui monitoramento oficial por satélite, bombeiros nem órgãos ambientais, e as parcelas da demo são fictícias.",
    footer: "ARA 1005 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
    score: "pontos",
  },
  es: {
    title: "Monitor de Bosques",
    subtitle: "Torre de observación para parcelas forestales: salud, humedad y alertas de fuego, sequía y deforestación.",
    tower: "Torre de observación · solo local",
    parcels: "Parcelas forestales",
    summary: "Resumen del área",
    weightedHealth: "Salud ponderada por área",
    totalArea: "Área total",
    parcelCount: "Parcelas vigiladas",
    activeAlerts: "Alertas activas",
    alerts: "Alertas",
    noAlerts: "Sin alertas para estas parcelas.",
    health: "Salud",
    fireRisk: "Riesgo de fuego",
    canopy: "Cobertura",
    humidity: "Humedad",
    temperature: "Temperatura",
    ndvi: "NDVI",
    area: "Área",
    trend: "Tendencia",
    highestRisk: "Mayor riesgo de fuego",
    healthiest: "Parcela más saludable",
    recommendations: "Próximos pasos recomendados",
    loadDemo: "Recargar parcelas de la demo",
    analyzeTitle: "Analiza tu propia parcela",
    analyzeHint: "Escribe indicadores que mediste o recibiste; nada sale de esta máquina.",
    fName: "Nombre", fArea: "Área (ha)", fCanopy: "Cobertura de copa (%)",
    fHumidity: "Humedad (%)", fTemp: "Temperatura (°C)", fNdvi: "NDVI (-1 a 1)",
    fRain: "Lluvia en 30 días (mm)", fSmoke: "Humo detectado",
    analyze: "Analizar parcela",
    result: "Resultado",
    error: "No se pudo analizar. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando parcelas de la demo…",
    band_healthy: "Saludable", band_watch: "Atención", band_stressed: "Estresada", band_critical: "Crítica",
    trend_improving: "Mejorando", trend_stable: "Estable", trend_declining: "Empeorando", trend_unknown: "Sin historial",
    alert_fire: "Fuego", alert_heat: "Calor", alert_drought: "Sequía", alert_deforestation: "Deforestación",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Medio", sev_low: "Bajo",
    rec_critical: "Atiende primero las alertas críticas.",
    rec_fire: "Verifica las alertas de fuego en el lugar y contacta a los bomberos si es real.",
    rec_deforestation: "Inspecciona las áreas deforestadas y documenta qué cambió.",
    rec_drought: "Mantén las parcelas en sequía bajo vigilancia más cercana.",
    rec_declining: "Vuelve a revisar pronto las parcelas en tendencia de empeoramiento.",
    rec_routine: "Mantén el monitoreo de rutina.",
    limits: "Límites honestos: esta torre solo razona sobre los indicadores que tú proporcionas. No reemplaza el monitoreo oficial por satélite, los bomberos ni los organismos ambientales, y las parcelas de la demo son ficticias.",
    footer: "ARA 1005 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
    score: "puntos",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1005 · Forest Monitor</title>
<style>
:root{--bg:#070f09;--panel:rgba(20,38,24,.72);--panel2:rgba(28,50,32,.6);--line:#2a4a30;--lime:#a3e635;--lime2:#65a30d;--text:#ecfccb;--muted:#9db8a2;--orange:#fb923c;--red:#f87171;--yellow:#facc15}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 85% -10%,#1d3a1e 0,transparent 60%),radial-gradient(700px 420px at -10% 30%,#12291a 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:min(100%,340px);flex:1}
.tower{flex:0 0 64px;height:84px;position:relative}
.tower:before{content:"";position:absolute;left:8px;right:8px;top:0;height:26px;border:2px solid var(--lime);border-radius:8px;background:linear-gradient(180deg,rgba(163,230,53,.35),rgba(163,230,53,.05));box-shadow:0 0 24px rgba(163,230,53,.45)}
.tower:after{content:"";position:absolute;left:30px;top:26px;width:4px;height:58px;background:linear-gradient(var(--lime2),transparent);box-shadow:-16px 0 0 -1px #3f6212,16px 0 0 -1px #3f6212}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--lime)}
.sub{color:var(--muted);max-width:620px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--lime);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--lime);color:#16240a}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:24px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:38px;font-weight:800;color:var(--lime);line-height:1}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:26px 0 12px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,248px),1fr));gap:14px}
.card{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:20px;padding:16px;position:relative;overflow:hidden}
.card:before{content:"";position:absolute;inset:auto -30px -46px auto;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,rgba(163,230,53,.28),transparent 70%)}
.card .id{color:var(--lime);font-weight:800;font-size:12px;letter-spacing:.12em}
.card .name{font-size:18px;font-weight:750;margin:2px 0 10px;overflow-wrap:anywhere}
.big{font-size:44px;font-weight:850;line-height:1}.big small{font-size:14px;color:var(--muted)}
.badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid var(--line);margin-left:8px;vertical-align:middle}
.b-healthy{color:var(--lime)}.b-watch{color:#4ade80}.b-stressed{color:var(--yellow)}.b-critical{color:var(--red)}
.meter{height:8px;border-radius:99px;background:#10220f;margin:10px 0 4px;overflow:hidden}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--lime2),var(--lime))}
.meter.fire i{background:linear-gradient(90deg,#b45309,var(--orange),var(--red))}
.rows{color:var(--muted);font-size:13.5px;line-height:1.65;margin-top:8px}
.rows b{color:var(--text);float:right}
.alerts{display:flex;flex-direction:column;gap:9px}
.alert{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;background:var(--panel);border:1px solid var(--line);border-left:5px solid var(--yellow);border-radius:14px;padding:11px 15px}
.alert.critical{border-left-color:var(--red)}.alert.high{border-left-color:var(--orange)}
.alert .sev{font-weight:800}.alert .det{color:var(--muted);font-size:12.5px;overflow-wrap:anywhere}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input{background:#0b1a0e;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.check{flex-direction:row;align-items:center;gap:9px;padding-top:22px}.check input{width:auto}
.btn{background:var(--lime);color:#16240a;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--lime);border:1px solid var(--lime2)}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.55}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
ul.rec{margin:8px 0;padding-left:20px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="tower" aria-hidden="true"></div>
    <div><h1><span class="n">ARA 1005</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="tower"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>

<h2 data-i18n="parcels"></h2>
<div class="grid" id="grid"><p class="muted" data-i18n="loading"></p></div>
<p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>

<h2 data-i18n="alerts"></h2>
<div class="alerts" id="alerts"></div>

<h2 data-i18n="summary"></h2>
<div class="panel" id="summary"></div>

<h2 data-i18n="analyzeTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="analyzeHint"></p>
  <form id="form">
    <label><span data-i18n="fName"></span><input id="f-name" value="My parcel"></label>
    <label><span data-i18n="fArea"></span><input id="f-area" type="number" step="any" value="120"></label>
    <label><span data-i18n="fCanopy"></span><input id="f-canopy" type="number" step="any" value="62"></label>
    <label><span data-i18n="fHumidity"></span><input id="f-humidity" type="number" step="any" value="34"></label>
    <label><span data-i18n="fTemp"></span><input id="f-temp" type="number" step="any" value="35"></label>
    <label><span data-i18n="fNdvi"></span><input id="f-ndvi" type="number" step="any" value="0.45"></label>
    <label><span data-i18n="fRain"></span><input id="f-rain" type="number" step="any" value="18"></label>
    <label class="check"><input id="f-smoke" type="checkbox"><span data-i18n="fSmoke"></span></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="analyze"></button></label>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1005-lang") || "en";
if (!I18N[lang]) lang = "en";
var demo = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var REC = {"critical-alerts-first":"rec_critical","verify-fire-on-site":"rec_fire","inspect-cleared-areas":"rec_deforestation","watch-drought-parcels":"rec_drought","recheck-declining-trend":"rec_declining","keep-routine-monitoring":"rec_routine"};
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1005 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!demo) return;
  var s = demo.summary;
  document.getElementById("stats").innerHTML =
    stat(s.areaWeightedHealth + "/100", t("weightedHealth")) +
    stat(s.totalAreaHa + " ha", t("totalArea")) +
    stat(s.parcelCount, t("parcelCount")) +
    stat(demo.alerts.length, t("activeAlerts"));
  document.getElementById("grid").innerHTML = demo.parcels.map(function(p){
    return '<article class="card"><div class="id">' + esc(p.id) + '</div><div class="name">' + esc(p.name) + '</div>' +
      '<div class="big">' + p.healthIndex + '<small> ' + t("health") + '</small><span class="badge b-' + p.band + '">' + t("band_" + p.band) + '</span></div>' +
      '<div class="meter"><i style="width:' + p.healthIndex + '%"></i></div>' +
      '<div class="rows">' + t("fireRisk") + ' <b>' + p.fireRisk + '/100</b></div>' +
      '<div class="meter fire"><i style="width:' + p.fireRisk + '%"></i></div>' +
      '<div class="rows">' + t("area") + ' <b>' + p.areaHa + ' ha</b><br>' + t("trend") + ' <b>' + t("trend_" + p.trend) + '</b></div></article>';
  }).join("");
  document.getElementById("alerts").innerHTML = demo.alerts.length ? demo.alerts.map(function(a){
    return '<div class="alert ' + a.severity + '"><span class="sev">' + t("sev_" + a.severity) + '</span><b>' + esc(a.parcelId) + ' · ' + t("alert_" + a.type) + '</b><span>' + a.score + ' ' + t("score") + '</span><span class="det">' + esc(a.detail) + '</span></div>';
  }).join("") : '<p class="muted">' + t("noAlerts") + '</p>';
  document.getElementById("summary").innerHTML =
    '<div class="rows" style="font-size:15px">' + t("highestRisk") + ' <b>' + esc(s.highestRiskParcelId) + '</b><br>' +
    t("healthiest") + ' <b>' + esc(s.healthiestParcelId) + '</b></div>' +
    '<h3>' + t("recommendations") + '</h3><ul class="rec">' +
    s.recommendations.map(function(r){ return '<li>' + t(REC[r] || r) + '</li>'; }).join("") + '</ul>';
}
function stat(v, k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ demo = d; render(); })
    .catch(function(){ document.getElementById("grid").innerHTML = '<p class="muted">' + t("error") + '</p>'; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1005-lang", lang); render(); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var num = function(id){ return parseFloat(document.getElementById(id).value); };
  var parcel = { id: "X1", name: document.getElementById("f-name").value, areaHa: num("f-area"),
    canopyCoverPct: num("f-canopy"), humidityPct: num("f-humidity"), temperatureC: num("f-temp"),
    ndvi: num("f-ndvi"), rainfallMm30d: num("f-rain"), smokeDetected: document.getElementById("f-smoke").checked };
  fetch("/api/analyze", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ parcels: [parcel] }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){
      var p = d.parcels[0];
      var lines = [t("result") + ": " + p.name, t("health") + ": " + p.healthIndex + "/100 (" + t("band_" + p.band) + ")",
        t("fireRisk") + ": " + p.fireRisk + "/100"];
      if (d.alerts.length) d.alerts.forEach(function(a){ lines.push(t("sev_" + a.severity) + " · " + t("alert_" + a.type) + " · " + a.score + " " + t("score")); });
      else lines.push(t("noAlerts"));
      document.getElementById("result").textContent = lines.join("\\n");
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
