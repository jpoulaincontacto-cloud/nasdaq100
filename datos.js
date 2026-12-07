/* Datos del panel. La tarea diaria reescribe SOLO este fichero. */
window.PANEL = {
  "fecha": "Lunes 7 de diciembre de 2026",
  "actualizado": "08:08 (Madrid)",
  "contrato": "MNQZ26",
  "contrato_nombre": "Micro E-mini Nasdaq-100 · dic. 2026 · ⚠ semana de rollover a MNQH27 (marzo 2027): MNQZ26 vence el 18 dic",
  "horas": [
    { "n": "Apertura cash", "v": "15:30" },
    { "n": "Cierre", "v": "22:00" },
    { "n": "Fed (miércoles)", "v": "20:00" }
  ],
  "precio": {
    "premarket": "≈ 26.755 (CFD US Tech 100, Investing)",
    "cambio": "≈ −140 · −0,4 / −0,5 %",
    "dir": "dn",
    "cierre_ayer": "≈ 26.895 (viernes, CFD; futuro: —)",
    "gap": "≈ −140 pts (bajista)",
    "gap_mnq": "≈ −280 $ por contrato MNQ"
  },
  "sesgo": {
    "dir": "dn",
    "titulo": "Bajista: falsa ruptura tras el desplome de la IA",
    "confianza": 3,
    "texto": "El viernes el Nasdaq se hundió un 2,37 % y el Nasdaq 100 cerca de un 2,6 % (QQQ −2,64 %). Fue una venta de IA: Nvidia −7,8 % y Broadcom −7,8 %, con el SOX −6,4 %. Las causas: dudas sobre el retorno de la inversión en IA y su financiación, un informe sobre los ingresos de OpenAI y el nuevo retraso del 10-Q de Nvidia por debilidades de control interno. El empleo sorprendió a la baja: −6.000 (esperado +90.000), con revisiones de −78.000. Aun así, la Fed subirá 25 pb el miércoles, totalmente descontado. El futuro perdió toda la zona de ruptura (27.085–27.137 y 27.000): la ruptura alcista de la semana pasada fue falsa. El fin de semana el Departamento de Justicia dijo que no tiene pruebas de delito contra Nvidia ni contra Huang. El futuro abrió en Asia con subidas de hasta +0,7 % y ahora cae ≈ 0,4–0,5 %, con Taiwán −5 % (TSMC −5,3 %).",
    "condicion": "Bajista mientras no recupere 27.000–27.137 (antiguo soporte, ahora resistencia). Pérdida de 26.638 → 26.351–26.400."
  },
  "ayer": {
    "titulo": "Qué pasó el viernes · 4 dic",
    "etiqueta": "Nasdaq −2,37 %",
    "dir": "dn",
    "resumen": "Fuerte venta de IA y tecnología. Cierres:\n• Nasdaq: −2,37 % (24.186,78).\n• Nasdaq 100: ≈ −2,6 % (QQQ −2,64 %).\n• S&P 500: −1,47 % (7.297,07), un 6,7 % bajo su récord.\n• Dow: −0,77 % (50.760,79).\n• Russell 2000: −0,21 % (2.772,91).\nTecnología −3,8 %, SOX −6,4 %; salud (+1,6 %), consumo básico e inmobiliario, al alza. Nvidia y Broadcom −7,8 %, Microsoft −3,7 %. DocuSign +15 % por su previsión. Empleo de noviembre: −6.000 (esperado +90.000; revisiones −78.000), paro 4,0 % y salarios +0,2 %. El 10 años bajó al 5,02 %, el VIX subió a 21,67 (+3,21) y el bitcoin cayó a mínimos de casi 3 años (≈ 46.400). Futuro NQ: cierre —.",
    "indices": [
      { "n": "Nasdaq", "v": "−2,37 %", "dir": "dn" },
      { "n": "S&P 500", "v": "−1,47 %", "dir": "dn" },
      { "n": "Dow", "v": "−0,77 %", "dir": "dn" },
      { "n": "Russell 2000", "v": "−0,21 %", "dir": "dn" }
    ]
  },
  "noticias": [
    { "t": "Desplome de la IA: dudas sobre el retorno y la financiación de la inversión, un informe sobre los ingresos de OpenAI y el nuevo retraso del 10-Q de Nvidia por debilidades de control interno (plazo: miércoles)", "v": "NVDA −7,8 %", "dir": "dn" },
    { "t": "Empleo de noviembre: −6.000 (esperado +90.000), revisiones de −78.000, paro 4,0 %, salarios +0,2 %", "v": "−6.000", "dir": "dn" },
    { "t": "El Departamento de Justicia dice que no tiene pruebas de delito contra Nvidia ni contra Huang; Nvidia revisa envíos desde Taiwán por las normas de exportación", "v": "NVDA", "dir": "up" },
    { "t": "Fed (miércoles): subida de 25 pb totalmente descontada y al menos 2 más en 2027 (antes del empleo se esperaban casi 4)", "v": "tipos", "dir": "dn" },
    { "t": "Taiwán cae más de un 5 % y TSMC un 5,3 % por la venta de la IA y el endurecimiento de las exportaciones", "v": "TAIEX ≈ −5 %", "dir": "dn" },
    { "t": "Esta semana: Broadcom, Adobe, Costco y Lululemon presentan resultados; IPC de EE. UU. el jueves", "v": "agenda", "dir": "" }
  ],
  "noticias_nota": "Precio: CFD US Tech 100 en el panel de Investing (26.755,5, −0,52 %; hora no indicada). Otras fuentes dan el futuro NQ en −0,36 % (IC Markets) y una subida inicial de hasta +0,7 % en Asia (Bloomberg). No he encontrado la cotización del futuro NQ en puntos.",
  "estructura": {
    "h4": "Falsa ruptura confirmada. La semana pasada el futuro superó 27.137 y llegó a ≈ 27.700 sin poder con 27.810–27.838 (máximo decreciente). El viernes se desplomó y perdió 27.524, 27.394, 27.085–27.137 y 27.000. El precio vuelve a la zona de la liquidación del 27 nov (≈ 26.765). La estructura bajista de 4H se reanuda: un máximo decreciente en ≈ 27.700, por debajo de 27.838.",
    "h1": "Bajista: el rebote inicial en Asia se ha vendido. El precio está en la zona 26.638–26.765. Resistencias de corto plazo: 27.000 y 27.085–27.137. Máx./mín. nocturnos: —."
  },
  "fuerza": [
    { "n": "DocuSign (vie.)", "v": "+15,1 %", "pct": 100, "dir": "up" },
    { "n": "Eli Lilly (vie.)", "v": "+2,4 %", "pct": 16, "dir": "up" },
    { "n": "Sector salud (vie.)", "v": "+1,6 %", "pct": 11, "dir": "up" },
    { "n": "Hang Seng (hoy)", "v": "+0,3 / +1 %", "pct": 5, "dir": "up" },
    { "n": "Nikkei (hoy)", "v": "−0,5 %", "pct": 4, "dir": "dn" },
    { "n": "Nasdaq (vie.)", "v": "−2,37 %", "pct": 16, "dir": "dn" },
    { "n": "Tecnología (vie.)", "v": "−3,8 %", "pct": 25, "dir": "dn" },
    { "n": "TSMC (hoy)", "v": "−5,3 %", "pct": 35, "dir": "dn" },
    { "n": "SOX (vie.)", "v": "−6,4 %", "pct": 43, "dir": "dn" },
    { "n": "Nvidia (vie.)", "v": "−7,8 %", "pct": 52, "dir": "dn" },
    { "n": "Broadcom (vie.)", "v": "−7,8 %", "pct": 52, "dir": "dn" }
  ],
  "fuerza_nota": "Viernes: Portfolio Terminal y The Weekend Spread. Asia: Investing.com, sesión en curso.",
  "niveles": [
    { "n": "Resistencia 3 · Proptraderz", "v": "27.394–27.430", "tipo": "r" },
    { "n": "Resistencia 2 · zona de ruptura perdida", "v": "27.085–27.137", "tipo": "r" },
    { "n": "Resistencia 1 · nivel psicológico", "v": "27.000", "tipo": "r" },
    { "n": "Cierre del viernes (CFD)", "v": "≈ 26.895", "tipo": "ref" },
    { "n": "Precio premarket (CFD)", "v": "≈ 26.755", "tipo": "precio" },
    { "n": "Soporte 1 · Proptraderz", "v": "26.638–26.710", "tipo": "s" },
    { "n": "Soporte 2 · Proptraderz", "v": "26.351–26.400", "tipo": "s" },
    { "n": "Soporte 3 · doble suelo de noviembre", "v": "24.976–25.027", "tipo": "s" }
  ],
  "niveles_nota": "Niveles del futuro NQ de diciembre (Proptraderz y Orderflowfutures); no he encontrado niveles nuevos publicados hoy. El precio es del CFD, que puede diferir del futuro en varios puntos. El contrato de marzo (MNQH27) cotiza con prima sobre el de diciembre: si cambias de contrato, ajusta los niveles. RSI: —.",
  "escenarios": {
    "principal": { "titulo": "Escenario principal · continuación bajista hacia 26.351–26.400", "dir": "dn", "texto": "Tras la falsa ruptura, cualquier rebote hacia 27.000–27.137 se vende. El precio pierde 26.638 y busca 26.351–26.400, con la IA bajo presión (10-Q de Nvidia el miércoles, Broadcom el miércoles por la tarde) y la Fed subiendo tipos.", "gatillo": "Gatillo: rechazo en 27.000–27.137 o cierre de 30 min bajo 26.638 tras la apertura cash (15:30)" },
    "alternativo": { "titulo": "Alternativo · rebote técnico", "dir": "up", "texto": "La noticia del Departamento de Justicia (no hay pruebas contra Nvidia ni Huang) y la bajada de rentabilidades tras el empleo débil provocan un rebote que recupera 27.000 y 27.137, y deja el viernes como un barrido.", "gatillo": "Gatillo: cierre de 30 min sobre 27.137" },
    "invalidacion": "Invalidación: cierre de 4H sobre 27.394 anula el sesgo bajista; cierre diario bajo 26.351 abre el camino al doble suelo 24.976–25.027."
  },
  "intermercado": [
    { "n": "Brent", "v": "≈ 92,96", "c": "+1,45 % hoy · WTI 84,36", "dir": "up" },
    { "n": "Bono 10A EE. UU.", "v": "≈ 5,03 %", "c": "+2 pb hoy · −5 pb el viernes", "dir": "up" },
    { "n": "Oro", "v": "≈ 3.795–3.816", "c": "+0,3 / +0,6 % hoy", "dir": "up" },
    { "n": "USD/JPY", "v": "≈ 160,8", "c": "EUR/USD 1,0822", "dir": "" },
    { "n": "VIX", "v": "21,67", "c": "+3,21 el viernes", "dir": "up" },
    { "n": "Bitcoin", "v": "≈ 46.400", "c": "mínimos de casi 3 años", "dir": "dn" }
  ],
  "globales": "Asia a la baja por los chips: Taiwán −4,7 / −5 % (TSMC −5,3 %, Hon Hai −4 %), Straits Times −1,3 %, Nikkei −0,5 %, Topix −0,6 %, Shanghái −0,5 %, Kospi −0,3 %. A la baja también, ASX −0,2 %. Al alza, Hang Seng +0,3 / +1 % y Nifty +0,2 %. Futuro del Euro Stoxx 50 −0,4 %. Hoy se estrena la ampliación de la negociación nocturna en EE. UU. Europa abre a las 09:00.",
  "agenda": [
    { "h": "15:30", "e": "Apertura de Wall Street", "imp": "medio" },
    { "h": "8–9 dic", "e": "Reunión de la Fed: subida de 25 pb descontada", "imp": "alto" },
    { "h": "9 dic", "e": "Decisión de la Fed (20:00) y rueda de prensa (20:30); plazo del 10-Q de Nvidia; Broadcom presenta tras el cierre", "imp": "alto" },
    { "h": "10 dic", "e": "IPC de EE. UU. (14:30); comparecencia de Huang a puerta cerrada", "imp": "alto" },
    { "h": "11 dic", "e": "Confianza de la Univ. de Michigan (16:00, est. 53,4)", "imp": "medio" },
    { "h": "Semana", "e": "Resultados de Adobe, Costco y Lululemon", "imp": "medio" },
    { "h": "18 dic", "e": "Vence MNQZ26; el rollover a MNQH27 suele hacerse esta semana (≈ 10–11 dic)", "imp": "medio" }
  ],
  "resultados": "Hoy: no he encontrado resultados relevantes del Nasdaq 100 confirmados. Esta semana: Broadcom (miércoles tras el cierre), Adobe, Costco y Lululemon (fechas: —).",
  "pesados": [
    { "t": "NVDA", "v": "−7,81 % (vie.)", "dir": "dn" },
    { "t": "AAPL", "v": "—", "dir": "" },
    { "t": "MSFT", "v": "−3,66 % (vie.)", "dir": "dn" },
    { "t": "AMZN", "v": "−1,65 % (vie.)", "dir": "dn" },
    { "t": "META", "v": "—", "dir": "" },
    { "t": "GOOGL", "v": "−2,17 % (vie.)", "dir": "dn" },
    { "t": "TSLA", "v": "−3,32 % (vie.)", "dir": "dn" },
    { "t": "AVGO", "v": "−7,82 % (vie.)", "dir": "dn" }
  ],
  "pesados_nota": "Variaciones del viernes según Portfolio Terminal; no da AAPL ni META. Premarket: —. Los futuros perpetuos de Nvidia en Hyperliquid llegaron a +4,6 % tras la noticia del Departamento de Justicia (Bloomberg).",
  "analisis": {
    "swing": {
      "dir": "dn",
      "marco": "Diario / 4H · días a semanas",
      "titulo": "Bajista: vender rebotes a la zona de ruptura perdida",
      "texto": "La ruptura alcista de la semana pasada fue falsa: no pudo con 27.810–27.838 y el viernes perdió 27.000. Mientras el precio esté bajo 27.137, se venden los rebotes hacia esa zona. Semana de alto riesgo: Fed, 10-Q de Nvidia, Broadcom e IPC. Es semana de rollover: los niveles del contrato de marzo van con prima.",
      "entrada": "27.000–27.137 (rechazo en 4H)",
      "stop": "Cierre de 4H sobre 27.430",
      "objetivos": ["26.638–26.710", "26.351–26.400", "25.027"],
      "alternativa": "Alternativa alcista: cierre diario sobre 27.430 anularía el escenario bajista y devolvería el foco a 27.838."
    },
    "intradia": {
      "dir": "dn",
      "marco": "15 min / 30 min · solo hoy",
      "titulo": "Bajista: vender rebotes a 27.000",
      "texto": "Gap bajista moderado tras un rebote fallido en Asia. Plan: vender un rebote a 26.895–27.000 (cierre del viernes / nivel psicológico) con rechazo en 15 min, o la ruptura de 26.638 con cierre de 30 min. Volumen bajo antes de la Fed: cuidado con los barridos.",
      "entrada": "26.895–27.000 (rechazo en 15 min) o ruptura de 26.638",
      "stop": "27.060 (o 26.720 si se entra en la ruptura)",
      "objetivos": ["26.710", "26.638", "26.400"],
      "alternativa": "Si el precio cierra 30 min sobre 27.137, se anulan los cortos: largos tácticos hacia 27.263–27.277 y 27.394."
    },
    "nota": "Análisis propio a partir de los niveles publicados (Proptraderz, Orderflowfutures) y la estructura de price action. No incluye tamaño de posición ni gestión de riesgo personal."
  },
  "aviso_horario": "Rollover: MNQZ26 vence el viernes 18 de diciembre. La liquidez pasa a MNQH27 (marzo 2027) a lo largo de esta semana, normalmente hacia el jueves 10–viernes 11. El contrato de marzo cotiza con prima sobre el de diciembre: si cambias de contrato, ajusta los niveles.",
  "fuentes": [
    { "n": "Portfolio Terminal (cierre del viernes, sectores y pesados)", "url": "https://portfolio-terminal.com/markets/stock-market-close/december-4-2026" },
    { "n": "The Weekend Spread (causas de la venta de la IA y Nasdaq 100)", "url": "https://theweekendspread.substack.com/p/the-close-friday-december-4-2026" },
    { "n": "Babypips (informe de empleo)", "url": "https://www.babypips.com/news/headline-us-jobs-report-november-2026-payrolls-fall-6000-fed" },
    { "n": "Bloomberg vía Swissinfo (futuros, Fed, Nvidia y divisas)", "url": "https://www.swissinfo.ch/eng/asian-shares-rise-with-us-futures,-bitcoin-steady:-markets-wrap/92497430" },
    { "n": "Investing.com (Asia y CFD del Nasdaq 100)", "url": "https://www.investing.com/news/stock-market-news/asia-stocks-subdued-as-ai-concerns-fed-rate-outlook-weigh-5069879" },
    { "n": "IC Markets (futuros, materias primas y agenda)", "url": "https://www.icmarkets.com.au/blog/stock-futures-decline-ahead-of-fed-decision-7th-december-2026-ic-markets/" },
    { "n": "Proptraderz (niveles del futuro NQ)", "url": "https://www.proptraderz.com/nq-daily-trade-plan-2026-11-26-27/" }
  ]
};
