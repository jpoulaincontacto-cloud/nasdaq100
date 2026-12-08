/* Datos del panel. La tarea diaria reescribe SOLO este fichero. */
window.PANEL = {
  "fecha": "Martes 8 de diciembre de 2026",
  "actualizado": "08:07 (Madrid)",
  "contrato": "MNQZ26",
  "contrato_nombre": "Micro E-mini Nasdaq-100 · dic. 2026 · ⚠ semana de rollover a MNQH27 (marzo 2027): MNQZ26 vence el 18 dic",
  "horas": [
    { "n": "Balanza comercial", "v": "14:30" },
    { "n": "Apertura cash", "v": "15:30" },
    { "n": "Cierre", "v": "22:00" },
    { "n": "Fed (miércoles)", "v": "20:00" }
  ],
  "precio": {
    "premarket": "— (en puntos) · +0,54 %",
    "cambio": "+0,54 % (Reuters, sesión asiática)",
    "dir": "up",
    "cierre_ayer": "— (futuro)",
    "gap": "≈ +140 pts (estimado a partir del %)",
    "gap_mnq": "≈ +280 $ por contrato MNQ (estimado)"
  },
  "sesgo": {
    "dir": "dn",
    "titulo": "Bajista: rebote técnico dentro de la caída",
    "confianza": 3,
    "texto": "Segunda jornada de castigo a la IA. Ayer el Nasdaq cayó un 1,49 % (23.826,04) y el S&P 500 un 1,02 %, mientras el SOX perdía otro 3,96 % tras el −6,4 % del viernes. Nvidia cayó un 5,7 % (130,87 $) al retrasar su informe trimestral, que vence el miércoles. Tesla se hundió un 10,4 % al romperse las negociaciones de fusión con SpaceX. Micron perdió un 6,7 %, y CrowdStrike, Zscaler y Okta, más de un 7,5 %. META subió un 4 %. El futuro sube esta madrugada un 0,54 %, con Asia en verde y el 10 años por debajo del 5 % (4,99 %), pero la estructura sigue bajista: máximos decrecientes desde 27.838 y la zona 26.638–26.765 perdida. Mañana la Fed sube 25 pb (≈ 97 % descontado) y vence el plazo de Nvidia.",
    "condicion": "Bajista bajo 26.765–27.000. Recuperar 27.000 con cierre de 4H cambiaría el tono; pérdida de 26.351 → 26.000 y 25.027."
  },
  "ayer": {
    "titulo": "Qué pasó ayer · lunes 7 dic",
    "etiqueta": "Nasdaq −1,49 %",
    "dir": "dn",
    "resumen": "Segundo día de venta en la IA. Cierres:\n• Nasdaq: −1,49 % (23.826,04).\n• S&P 500: −1,02 % (7.222,54).\n• Dow: −0,67 % (50.420,61).\n• Nasdaq 100 y Russell 2000: —.\nEl SOX cayó un 3,96 % (−6,4 % el viernes). Nvidia −5,7 % por el retraso de su 10-Q (vence el miércoles); Tesla −10,4 % al acabar las negociaciones con SpaceX; Micron −6,7 %; Broadcom −2,2 %. Software de ciberseguridad a la baja: CrowdStrike −8,2 %, Zscaler −7,8 %, Okta −8,6 %; SanDisk −11,4 %. Al alza, META +4 %, Coinbase +7,9 % (con el rebote del bitcoin) y DoorDash +5,4 %. Futuro NQ: cierre —.",
    "indices": [
      { "n": "Nasdaq", "v": "−1,49 %", "dir": "dn" },
      { "n": "S&P 500", "v": "−1,02 %", "dir": "dn" },
      { "n": "Dow", "v": "−0,67 %", "dir": "dn" },
      { "n": "SOX", "v": "−3,96 %", "dir": "dn" }
    ]
  },
  "noticias": [
    { "t": "Nvidia retrasa su informe trimestral (plazo: miércoles) y sigue bajo escrutinio en Washington; Huang declara el jueves a puerta cerrada", "v": "NVDA −5,7 %", "dir": "dn" },
    { "t": "Tesla y SpaceX rompen sus negociaciones de fusión por desacuerdos sobre la valoración", "v": "TSLA −10,4 %", "dir": "dn" },
    { "t": "La Fed empieza hoy su última reunión del año: subida de 25 pb descontada (≈ 97 %); decisión y rueda de prensa de Warsh mañana", "v": "Fed", "dir": "dn" },
    { "t": "Los chips encadenan dos días de caídas fuertes: SOX −3,96 % tras el −6,4 % del viernes; Micron −6,7 %", "v": "SOX", "dir": "dn" },
    { "t": "El IPC del jueves se espera en ≈ 3,7 % interanual; Trump pide bajar los tipos", "v": "IPC", "dir": "" },
    { "t": "Rebote nocturno: futuro del Nasdaq 100 +0,54 %, Euro Stoxx 50 +0,68 %, 10 años en 4,99 %", "v": "+0,54 %", "dir": "up" }
  ],
  "noticias_nota": "Futuro NQ: Reuters vía MarketScreener da +0,54 % en la sesión asiática, sin cotización en puntos ni hora exacta. El gap en puntos es una estimación a partir de ese %.",
  "estructura": {
    "h4": "Bajista. La ruptura alcista de la semana pasada (máximo ≈ 27.700, por debajo de 27.838) fue falsa. El viernes y el lunes el futuro perdió 27.000 y la zona 26.638–26.765 (liquidación del 27 nov), con mínimos y máximos decrecientes. El siguiente soporte es 26.351–26.400; por debajo, 26.000 y el doble suelo de noviembre, 24.976–25.027.",
    "h1": "Rebote nocturno (+0,54 %) tras dos sesiones de caída. Es un rebote de corto plazo dentro de la tendencia bajista mientras no recupere 26.765–27.000. Máx./mín. nocturnos: —."
  },
  "fuerza": [
    { "n": "Coinbase (lun.)", "v": "+7,9 %", "pct": 76, "dir": "up" },
    { "n": "Charter (lun.)", "v": "+6,5 %", "pct": 62, "dir": "up" },
    { "n": "DoorDash (lun.)", "v": "+5,4 %", "pct": 52, "dir": "up" },
    { "n": "META (lun.)", "v": "+4,0 %", "pct": 38, "dir": "up" },
    { "n": "Kospi (hoy)", "v": "+0,8 / +1,2 %", "pct": 10, "dir": "up" },
    { "n": "Futuro NQ (noche)", "v": "+0,54 %", "pct": 5, "dir": "up" },
    { "n": "Nasdaq (lun.)", "v": "−1,49 %", "pct": 14, "dir": "dn" },
    { "n": "SOX (lun.)", "v": "−3,96 %", "pct": 38, "dir": "dn" },
    { "n": "Nvidia (lun.)", "v": "−5,7 %", "pct": 55, "dir": "dn" },
    { "n": "CrowdStrike (lun.)", "v": "−8,2 %", "pct": 79, "dir": "dn" },
    { "n": "Tesla (lun.)", "v": "−10,4 %", "pct": 100, "dir": "dn" }
  ],
  "fuerza_nota": "Lunes: The Library Estate y AP. Asia y futuros: Reuters (MarketScreener) y HDFC Sky.",
  "niveles": [
    { "n": "Resistencia 3 · zona de ruptura perdida", "v": "27.085–27.137", "tipo": "r" },
    { "n": "Resistencia 2 · nivel psicológico", "v": "27.000", "tipo": "r" },
    { "n": "Resistencia 1 · liquidación del 27 nov / Proptraderz", "v": "26.638–26.765", "tipo": "r" },
    { "n": "Precio premarket", "v": "— (+0,54 %)", "tipo": "precio" },
    { "n": "Soporte 1 · Proptraderz", "v": "26.351–26.400", "tipo": "s" },
    { "n": "Soporte 2 · nivel psicológico", "v": "26.000", "tipo": "s" },
    { "n": "Soporte 3 · doble suelo de noviembre", "v": "24.976–25.027", "tipo": "s" }
  ],
  "niveles_nota": "Niveles del futuro NQ de diciembre (Proptraderz y Orderflowfutures); no he encontrado niveles nuevos publicados hoy ni la cotización del futuro en puntos. El contrato de marzo (MNQH27) cotiza con prima sobre el de diciembre: si cambias de contrato, ajusta los niveles. RSI: —.",
  "escenarios": {
    "principal": { "titulo": "Escenario principal · rebote vendido bajo 26.765", "dir": "dn", "texto": "El rebote nocturno se agota en 26.638–26.765 y el mercado vuelve a vender antes de la Fed y del plazo de Nvidia de mañana. El precio busca 26.351–26.400 y, si cede, 26.000.", "gatillo": "Gatillo: rechazo en 26.638–26.765 tras la apertura cash (15:30) con cierre de 30 min por debajo" },
    "alternativo": { "titulo": "Alternativo · rebote de alivio", "dir": "up", "texto": "La bajada del 10 años por debajo del 5 % y el rebote de Asia extienden el alivio: el precio recupera 26.765 y llega a 27.000–27.137, donde aparece la resistencia fuerte.", "gatillo": "Gatillo: cierre de 30 min sobre 26.765" },
    "invalidacion": "Invalidación: cierre de 4H sobre 27.137 anula el sesgo bajista; cierre diario bajo 26.000 abre el doble suelo 24.976–25.027."
  },
  "intermercado": [
    { "n": "Brent", "v": "≈ 89,5", "c": "−0,3 / −0,5 % · WTI ≈ 81,1", "dir": "dn" },
    { "n": "Bono 10A EE. UU.", "v": "≈ 4,99 %", "c": "−1,65 pb", "dir": "dn" },
    { "n": "Oro", "v": "—", "c": "—", "dir": "" },
    { "n": "USD/JPY", "v": "≈ 160,4–160,5", "c": "EUR/USD 1,0863 · DXY 104,71", "dir": "" },
    { "n": "VIX", "v": "—", "c": "—", "dir": "" },
    { "n": "Bitcoin", "v": "≈ 47.061", "c": "−1,35 % hoy", "dir": "dn" }
  ],
  "globales": "Asia al alza tras dos sesiones de caídas: Kospi +0,8 / +1,2 % (SK Hynix +1,5 %), Taiwán +0,4 / +0,7 %, Hang Seng +0,5 %, Shanghái +0,1 %, MSCI Asia-Pacífico sin Japón +0,4 %. Nikkei entre −0,4 % y +0,2 % según la fuente (Kioxia −3,2 %). ASX plano. El RBA mantiene los tipos en el 4,85 %. Futuro del Euro Stoxx 50 +0,68 %; Europa abre a las 09:00.",
  "agenda": [
    { "h": "14:30", "e": "Balanza comercial de EE. UU.", "imp": "medio" },
    { "h": "15:30", "e": "Apertura de Wall Street", "imp": "medio" },
    { "h": "Hoy", "e": "Empieza la reunión de la Fed (2 días)", "imp": "medio" },
    { "h": "9 dic", "e": "Fed: decisión (20:00) y rueda de prensa de Warsh (20:30), subida de 25 pb descontada; plazo del 10-Q de Nvidia; Broadcom presenta tras el cierre", "imp": "alto" },
    { "h": "10 dic", "e": "IPC de noviembre (14:30, est. ≈ 3,7 % interanual); Huang declara a puerta cerrada", "imp": "alto" },
    { "h": "11 dic", "e": "Confianza de la Univ. de Michigan (16:00)", "imp": "medio" },
    { "h": "18 dic", "e": "Vence MNQZ26; el rollover a MNQH27 suele hacerse hacia el 10–11 dic", "imp": "medio" }
  ],
  "resultados": "Hoy: no he encontrado resultados relevantes del Nasdaq 100 confirmados. Esta semana: Broadcom (miércoles tras el cierre), Adobe, Costco y Lululemon (fechas: —).",
  "pesados": [
    { "t": "NVDA", "v": "−5,72 % (130,87)", "dir": "dn" },
    { "t": "AAPL", "v": "—", "dir": "" },
    { "t": "MSFT", "v": "—", "dir": "" },
    { "t": "AMZN", "v": "—", "dir": "" },
    { "t": "META", "v": "+3,98 % (650,60)", "dir": "up" },
    { "t": "GOOGL", "v": "—", "dir": "" },
    { "t": "TSLA", "v": "−10,36 % (368,12)", "dir": "dn" },
    { "t": "AVGO", "v": "−2,2 %", "dir": "dn" }
  ],
  "pesados_nota": "Cierres del lunes (The Library Estate y AP); mis fuentes no dan AAPL, MSFT, AMZN ni GOOGL. Premarket: —.",
  "analisis": {
    "swing": {
      "dir": "dn",
      "marco": "Diario / 4H · días a semanas",
      "titulo": "Bajista: vender rebotes bajo 27.000",
      "texto": "La falsa ruptura de la semana pasada dio paso a dos sesiones de fuerte caída, con mínimos y máximos decrecientes. Mientras el precio no recupere 27.000–27.137, los rebotes se venden. Semana de máximo riesgo: Fed y plazo de Nvidia mañana, Broadcom mañana por la tarde, IPC y Huang el jueves. Rollover a MNQH27 esta semana: ajusta los niveles a la prima del contrato de marzo.",
      "entrada": "26.765–27.000 (rechazo en 4H)",
      "stop": "Cierre de 4H sobre 27.137",
      "objetivos": ["26.351–26.400", "26.000", "25.027"],
      "alternativa": "Alternativa alcista: cierre diario sobre 27.137 anularía el escenario bajista y devolvería el foco a 27.394–27.430."
    },
    "intradia": {
      "dir": "dn",
      "marco": "15 min / 30 min · solo hoy",
      "titulo": "Bajista: vender el rebote en 26.638–26.765",
      "texto": "Gap alcista moderado en una tendencia bajista. Plan: dejar que el rebote llegue a 26.638–26.765 y vender si hay rechazo en 15 min. Víspera de la Fed: puede haber poco recorrido y barridos en ambos sentidos.",
      "entrada": "26.638–26.765 (rechazo en 15 min)",
      "stop": "26.820",
      "objetivos": ["26.500", "26.351–26.400", "26.200"],
      "alternativa": "Si el precio cierra 30 min sobre 26.765, se anulan los cortos: largos tácticos hacia 27.000 y 27.085–27.137."
    },
    "nota": "Análisis propio a partir de los niveles publicados (Proptraderz, Orderflowfutures) y la estructura de price action. No incluye tamaño de posición ni gestión de riesgo personal."
  },
  "aviso_horario": "Rollover: MNQZ26 vence el viernes 18 de diciembre. La liquidez pasa a MNQH27 (marzo 2027) a lo largo de esta semana, normalmente hacia el jueves 10–viernes 11. El contrato de marzo cotiza con prima sobre el de diciembre: si cambias de contrato, ajusta los niveles.",
  "fuentes": [
    { "n": "The Library Estate (cierre del lunes y pesados)", "url": "https://thelibraryestate.com/united-states-markets-closing-report-nasdaq-falls-1-5-as-tesla-and-chipmakers-slide-ahead-of-the-fed-dec-7-2026/" },
    { "n": "AP (Asia, Nvidia, Tesla, divisas e IPC)", "url": "https://www.clickondetroit.com/business/2026/12/08/asian-stocks-are-mixed-after-nvidia-and-other-ai-stocks-drag-wall-st-lower/" },
    { "n": "Reuters vía MarketScreener (futuros, divisas, bonos y Fed)", "url": "https://www.marketscreener.com/news/asian-shares-edge-higher-as-ai-concerns-weigh-oil-aussie-dollar-fall-ce7851d3de80fe2d" },
    { "n": "HDFC Sky (cierre y Asia)", "url": "https://hdfcsky.com/news/global-markets-today-december-8-2026-asia-rises-oil-slips-below-90" },
    { "n": "Proptraderz (niveles del futuro NQ)", "url": "https://www.proptraderz.com/nq-daily-trade-plan-2026-11-26-27/" }
  ]
};
