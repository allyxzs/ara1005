# ARA 1005 · Monitor de Florestas

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1005 Monitor de Florestas](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1005" width="96" align="left">

**Uma torre de observação para suas parcelas florestais — saúde,
umidade e alertas de fogo, seca e desmate, calculados localmente a
partir de indicadores que você fornece.**

O ARA 1005 acompanha indicadores e alertas de áreas florestais: você
informa parcelas com cobertura de copa, umidade, temperatura, um índice
de vegetação tipo NDVI, chuva recente, um sinal opcional de fumaça e
área desmatada, e ele devolve um índice de saúde (0–100) por parcela,
alertas de fogo / seca / desmate / calor com severidade e pontuação de
risco, a tendência em relação à leitura anterior e um resumo ponderado
pela área com próximos passos recomendados. Tudo roda na sua máquina:
sem conta, sem telemetria, sem rede externa, zero dependências (só a
biblioteca padrão do Node 22+).

<br clear="left">

![Página da torre de observação com a grade de parcelas](assets/print.png)

## O que ele faz

- **Índice de saúde por parcela (0–100)** — cobertura de copa (35 pts),
  NDVI (30), umidade (20) e conforto térmico (15), classificado como
  saudável / atenção / estressada / crítica.
- **Alertas com severidade** — fogo (calor + secura + pouca chuva +
  fumaça), calor, seca (pouca chuva + baixa umidade) e desmate (queda
  de cobertura e/ou hectares desmatados), cada um com pontuação de
  risco 0–100, ordenados do mais grave ao menos grave.
- **Tendência** — melhorando / estável / piorando a partir da cobertura
  e do NDVI anteriores, quando você os informa.
- **Resumo da área** — hectares totais, saúde ponderada pela área,
  contagem de faixas e alertas, parcela de maior risco de fogo e a mais
  saudável, e códigos de recomendação.
- **Página trilíngue da torre** — interface completa em inglês (padrão),
  português e espanhol, com seletor EN/PT/ES visível e preferência
  salva em `localStorage`. O herói é a grade de parcelas com medidores
  de saúde e risco de fogo; você também pode analisar sua própria
  parcela no formulário.

![Índice de saúde por parcela, gerado pelo próprio agente](assets/grafico.svg)

## Exemplo real (demo determinística)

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

Analise suas próprias parcelas a partir de um arquivo JSON (veja
`exemplo/parcelas.json`):

```console
$ ./bin/ara1005 analyze exemplo/parcelas.json
$ ./bin/ara1005 analyze exemplo/parcelas.json --json
```

A entrada é um array de parcelas ou `{"parcels":[...]}`. Cada parcela
precisa de `id`, `name`, `areaHa`, `canopyCoverPct` (0–100),
`humidityPct` (0–100), `temperatureC` e `ndvi` (-1..1);
`rainfallMm30d`, `smokeDetected`, `clearedHa30d`,
`previousCanopyCoverPct` e `previousNdvi` são opcionais.

## Como rodar

Requer Node.js 22.18+ (type stripping nativo de TypeScript). Sem etapa
de instalação, sem dependências.

```console
./bin/ara1005 demo          # demo offline com parcelas fictícias
./bin/ara1005 serve         # torre em http://127.0.0.1:10050/
./bin/ara1005 grafico       # imprime o gráfico SVG determinístico
./bin/ara1005 --version
make test                   # node --test tests/*.test.ts
make check                  # testes + diff do gráfico + demo + exemplo
```

## API local

O servidor escuta **somente** em `127.0.0.1:10050`.

| Rota | Descrição |
|---|---|
| `GET /` | Página trilíngue da torre (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1005","porta":10050}` |
| `GET /api/demo` | Análise completa das 8 parcelas fictícias da demo |
| `POST /api/analyze` | Corpo: `{"parcels":[...]}` → parcelas, alertas, resumo |

Entrada inválida retorna HTTP 400 com uma mensagem de `error` clara.

## Testes

```console
make test
```

16 testes cobrem o núcleo de saúde/risco de fogo, as regras de alerta,
a tendência, a validação de entrada, o determinismo da demo e do
gráfico, o contrato HTTP e a regra trilíngue (dicionários EN/PT/ES com
conjuntos de chaves idênticos, seletor + preferência salva + inglês
padrão no HTML servido, e os três READMEs se linkando).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, sem
CDN, sem telemetria, sem conta e sem requisição externa. Os dados das
suas parcelas nunca saem da máquina; a única preferência guardada é o
idioma da interface no `localStorage` do navegador.

## Limites honestos

Esta torre **não observa nada sozinha**: não tem feed de satélite, rede
de sensores nem dados oficiais — só raciocina sobre os indicadores que
você digita ou cola, com regras simples e transparentes. **Não**
substitui monitoramento oficial por satélite, bombeiros nem órgãos
ambientais. Se um alerta de fogo parecer real, verifique no local e
acione os bombeiros da sua região. As parcelas da demo e seus valores
de NDVI são fictícios, com data de referência fixa (2026-12-17).

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
