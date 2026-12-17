// main.ts — CLI of ARA 1005 Forest Monitor (Monitor de Florestas).
//
//   bin/ara1005 demo [--json]
//   bin/ara1005 analyze exemplo/parcelas.json [--json]
//   bin/ara1005 grafico [file.svg]
//   bin/ara1005 serve [--porta 10050]
//   bin/ara1005 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroFloresta } from "./floresta.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1005 · Forest Monitor ${VERSAO}
A watchtower for forest parcels — local and private.

Tracks indicators and alerts for forest parcels you describe:
canopy cover, humidity, temperature, NDVI-like vegetation index,
recent rainfall, smoke flag and cleared area become a health index
(0–100), fire/drought/deforestation alerts with severity, trend and
an area summary. It observes nothing by itself: no satellite, no
sensors, no official data — it reasons over the numbers you give it.

Usage:
  ./bin/ara1005 demo                          offline demo (fictional parcels)
  ./bin/ara1005 demo --json                   the same demo as JSON
  ./bin/ara1005 analyze exemplo/parcelas.json analyze parcels from a JSON file
  ./bin/ara1005 analyze file.json --json      full analysis as JSON
  ./bin/ara1005 grafico                       print assets/grafico.svg
  ./bin/ara1005 grafico out.svg               write the chart to out.svg
  ./bin/ara1005 serve                         watchtower at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1005 --version                     version
  ./bin/ara1005 help                          this help

Input JSON: an array of parcels, or {"parcels":[...]}. Each parcel:
  id, name, areaHa, canopyCoverPct (0–100), humidityPct (0–100),
  temperatureC, ndvi (-1..1), and optionally rainfallMm30d,
  smokeDetected, clearedHa30d, previousCanopyCoverPct, previousNdvi.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1005 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "analyze" || cmd === "analisar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroFloresta("usage: ara1005 analyze <parcels.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroFloresta(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(analise, null, 2) : relatorioDemo(analise, `analysis of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroFloresta("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
