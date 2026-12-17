# ARA 1005 · Monitor de Bosques

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración del ARA 1005 Monitor de Bosques](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1005" width="96" align="left">

**Una torre de observación para tus parcelas forestales — salud,
humedad y alertas de fuego, sequía y deforestación, calculados
localmente a partir de indicadores que tú proporcionas.**

El ARA 1005 sigue indicadores y alertas de áreas forestales: le das
parcelas con cobertura de copa, humedad, temperatura, un índice de
vegetación tipo NDVI, lluvia reciente, una señal opcional de humo y
área deforestada, y devuelve un índice de salud (0–100) por parcela,
alertas de fuego / sequía / deforestación / calor con severidad y
puntuación de riesgo, la tendencia frente a la lectura anterior y un
resumen ponderado por área con próximos pasos recomendados. Todo
funciona en tu máquina: sin cuenta, sin telemetría, sin red externa,
cero dependencias (solo la biblioteca estándar de Node 22+).

<br clear="left">

![Página de la torre de observación con la cuadrícula de parcelas](assets/print.png)

## Qué hace

- **Índice de salud por parcela (0–100)** — cobertura de copa (35 pts),
  NDVI (30), humedad (20) y confort térmico (15), clasificado como
  saludable / atención / estresada / crítica.
- **Alertas con severidad** — fuego (calor + sequedad + poca lluvia +
  humo), calor, sequía (poca lluvia + baja humedad) y deforestación
  (caída de cobertura y/o hectáreas deforestadas), cada una con
  puntuación de riesgo 0–100, ordenadas de la más grave a la menos.
- **Tendencia** — mejorando / estable / empeorando a partir de la
  cobertura y el NDVI anteriores, cuando los proporcionas.
- **Resumen del área** — hectáreas totales, salud ponderada por área,
  conteo de bandas y alertas, parcela con mayor riesgo de fuego y la
  más saludable, y códigos de recomendación.
- **Página trilingüe de la torre** — interfaz completa en inglés (por
  defecto), portugués y español, con selector EN/PT/ES visible y
  preferencia guardada en `localStorage`. El héroe es la cuadrícula de
  parcelas con medidores de salud y riesgo de fuego; también puedes
  analizar tu propia parcela en el formulario.

![Índice de salud por parcela, generado por el propio agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

```console
$ ./bin/ara1005 demo
ARA 1005 Forest Monitor — demo (fictional parcels) (2026-12-17)
Parcels: 8 · Area: 2970 ha · Area-weighted health: 74.21/100
Bands: healthy 3 · watch 2 · stressed 3 · critical 0

Parcels (health / fire risk / trend):
  A1  North Ridge      health   94.5  fire      0  healthy  stable
  B2  Ember Slope      health   42.6  fire   100  stressed declining
  C1  New Clearing     health     60  fire  20.35  watch    declining
  D1  Old Growth Core  health   97.3  fire      0  healthy  stable
  ...

Alerts: 10 (critical 2, high 2, medium 2, low 4)
  [critical] B2 fire score=100 fireRisk=100 tempC=39 humidityPct=22 smoke=true
  [critical] C1 deforestation score=100 canopyDropPp=16 clearedHa30d=26 clearedPct=6.84
  ...
Highest fire risk: B2 · Healthiest: D1
```

Analiza tus propias parcelas desde un archivo JSON (ver
`exemplo/parcelas.json`):

```console
$ ./bin/ara1005 analyze exemplo/parcelas.json
$ ./bin/ara1005 analyze exemplo/parcelas.json --json
```

La entrada es un array de parcelas o `{"parcels":[...]}`. Cada parcela
necesita `id`, `name`, `areaHa`, `canopyCoverPct` (0–100),
`humidityPct` (0–100), `temperatureC` y `ndvi` (-1..1);
`rainfallMm30d`, `smokeDetected`, `clearedHa30d`,
`previousCanopyCoverPct` y `previousNdvi` son opcionales.

## Cómo ejecutarlo

Requiere Node.js 22.18+ (type stripping nativo de TypeScript). Sin paso
de instalación, sin dependencias.

```console
./bin/ara1005 demo          # demo sin conexión con parcelas ficticias
./bin/ara1005 serve         # torre en http://127.0.0.1:10050/
./bin/ara1005 grafico       # imprime el gráfico SVG determinístico
./bin/ara1005 --version
make test                   # node --test tests/*.test.ts
make check                  # pruebas + diff del gráfico + demo + ejemplo
```

## API local

El servidor escucha **solo** en `127.0.0.1:10050`.

| Ruta | Descripción |
|---|---|
| `GET /` | Página trilingüe de la torre (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1005","porta":10050}` |
| `GET /api/demo` | Análisis completo de las 8 parcelas ficticias |
| `POST /api/analyze` | Cuerpo: `{"parcels":[...]}` → parcelas, alertas, resumen |

La entrada inválida devuelve HTTP 400 con un mensaje de `error` claro.

## Pruebas

```console
make test
```

16 pruebas cubren el núcleo de salud/riesgo de fuego, las reglas de
alerta, la tendencia, la validación de entrada, el determinismo de la
demo y del gráfico, el contrato HTTP y la regla trilingüe
(diccionarios EN/PT/ES con conjuntos de claves idénticos, selector +
preferencia guardada + inglés por defecto en el HTML servido, y los
tres README enlazándose entre sí).

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`,
sin CDN, sin telemetría, sin cuenta y sin peticiones externas. Los
datos de tus parcelas nunca salen de la máquina; la única preferencia
guardada es el idioma de la interfaz en el `localStorage` del
navegador.

## Límites honestos

Esta torre **no observa nada por sí sola**: no tiene feed satelital,
red de sensores ni datos oficiales — solo razona sobre los indicadores
que escribes o pegas, con reglas simples y transparentes. **No**
reemplaza el monitoreo oficial por satélite, los bomberos ni los
organismos ambientales. Si una alerta de fuego parece real, verifícala
en el lugar y contacta a los bomberos de tu zona. Las parcelas de la
demo y sus valores de NDVI son ficticios, con fecha de referencia fija
(2026-12-17).

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
