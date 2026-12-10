/* Datos del panel. La tarea diaria reescribe SOLO este fichero. */
window.PANEL = {
  "fecha": "Jueves 10 de diciembre de 2026",
  "actualizado": "08:07 (Madrid)",
  "contrato": "MNQZ26 → MNQH27",
  "contrato_nombre": "Micro E-mini Nasdaq-100 · ⚠ hoy es el día habitual de rollover: la liquidez pasa de MNQZ26 (vence el 18 dic) a MNQH27 (marzo 2027)",
  "horas": [
    { "n": "IPC EE. UU.", "v": "14:30" },
    { "n": "Apertura cash", "v": "15:30" },
    { "n": "Cierre", "v": "22:00" }
  ],
  "precio": {
    "premarket": "— (en puntos) · −1,12 % (04:54)",
    "cambio": "−1,12 % (Stocktwits, 22:54 ET)",
    "dir": "dn",
    "cierre_ayer": "— (futuro)",
    "gap": "≈ −300 pts (estimado a partir del %)",
    "gap_mnq": "≈ −600 $ por contrato MNQ (estimado)"
  },
  "sesgo": {
    "dir": "dn",
    "titulo": "Bajista: la Fed dura y la venta del software pesan antes del IPC",
    "confianza": 2,
    "texto": "La Fed subió ayer 25 pb (4,00–4,25 %) por unanimidad y su gráfico de puntos anticipa al menos 2 subidas más en 2027. Hay un 75 % de probabilidad de otra subida en enero. Warsh dijo que no ve empeorar la inflación, aunque sigue demasiado alta. El cierre fue casi plano tras una sesión de vaivenes: Nasdaq +0,16 % (24.063,38), S&P 500 +0,01 %, Dow −0,01 %. Los chips rebotaron (Micron +11 %, Nvidia +2,3 %, SOXX más de +3 %); Microsoft cayó un 4 %. Por la noche: Broadcom sube un 2–4 % tras batir; Nvidia presentó su 10-Q y avisa de posibles multas materiales por una revisión de exportaciones vía Taiwán; Adobe cae más de un 4,5 % por una previsión de 2027 débil, y arrastra al software (ServiceNow). El futuro del NQ caía un 1,12 % a las 04:54 Madrid, aunque Asia rebota (Kospi hasta +3,5 %). Hoy, IPC (14:30) y Huang ante la Cámara.",
    "condicion": "Bajista bajo 26.638–26.765. Un IPC suave puede dar un rebote hacia 27.000; pérdida de 26.351 → 26.000 y 25.027."
  },
  "ayer": {
    "titulo": "Qué pasó ayer · miércoles 9 dic",
    "etiqueta": "Nasdaq +0,16 %",
    "dir": "up",
    "resumen": "Día de Fed con vaivenes. Cierres:\n• Nasdaq: +0,16 % (24.063,38).\n• S&P 500: +0,01 % (7.258,07).\n• Dow: −0,01 % (50.735,17).\n• Russell 2000: +0,68 % (2.734,86).\n• Nasdaq 100: —.\nLa Fed subió 25 pb hasta el 4,00–4,25 % por unanimidad (12-0). El gráfico de puntos apunta a ≈ 4,6 % en 2027 (al menos 2 subidas más). Chips al alza: Micron +11,1 %, Nvidia +2,3 %, Broadcom +1,7 % antes de resultados. Microsoft −4 %. Chewy +27,5 %, Coinbase ≈ +9 %. El VIX bajó a 20,57, el 10 años al 4,94 % y el oro subió un 1,8 % (3.865). El bitcoin rebotó un 6 % (≈ 50.280) tras perder los 41.000. Futuro NQ: cierre —.",
    "indices": [
      { "n": "Nasdaq", "v": "+0,16 %", "dir": "up" },
      { "n": "S&P 500", "v": "+0,01 %", "dir": "up" },
      { "n": "Dow", "v": "−0,01 %", "dir": "dn" },
      { "n": "Russell 2000", "v": "+0,68 %", "dir": "up" }
    ]
  },
  "noticias": [
    { "t": "La Fed sube 25 pb (4,00–4,25 %) por unanimidad y anticipa al menos 2 subidas más en 2027; ≈ 75 % de probabilidad de otra en enero", "v": "Fed", "dir": "dn" },
    { "t": "Nvidia presenta su 10-Q y avisa de posibles multas materiales por una revisión de exportaciones vía Taiwán, sin poder estimarlas", "v": "NVDA", "dir": "dn" },
    { "t": "Broadcom bate en el 4T y prevé ventas del 1T por encima del consenso", "v": "AVGO +2 / +4 %", "dir": "up" },
    { "t": "Adobe bate, pero su previsión de ventas de 2027 decepciona por la competencia; el software cae fuera de hora (ServiceNow)", "v": "ADBE −4,5 %", "dir": "dn" },
    { "t": "IPC de noviembre hoy (14:30): est. 3,7 % interanual general y 2,9 % subyacente, −0,1 % mensual", "v": "IPC", "dir": "" },
    { "t": "Huang declara hoy ante el Comité de Inteligencia de la Cámara", "v": "NVDA", "dir": "" }
  ],
  "noticias_nota": "Futuro NQ: Stocktwits da −1,12 % a las 22:54 ET (04:54 Madrid). Reuters daba el futuro del S&P entre −0,1 % y −0,6 % en Asia, y un titular de Investing habla de futuros al alza; no pude leer ese artículo por el límite de consultas del servicio de lectura. Sin cotización en puntos: el gap es una estimación.",
  "estructura": {
    "h4": "Bajista. Desde la falsa ruptura (máximo ≈ 27.700, por debajo de 27.838) hay máximos decrecientes: 26.638–26.765 el martes. El soporte 26.351–26.400 sigue siendo el suelo de corto plazo. Si el gap de hoy lo perfora, los siguientes son 26.000 y el doble suelo de noviembre, 24.976–25.027. Ojo al cambio de contrato: los niveles de MNQH27 van con prima.",
    "h1": "Caída nocturna tras la Fed y la venta del software, con Asia al alza. El IPC (14:30) marcará la dirección. Resistencias: 26.638–26.765; soportes: 26.351–26.400 y 26.000. Máx./mín. nocturnos: —."
  },
  "fuerza": [
    { "n": "Chewy (mié.)", "v": "+27,5 %", "pct": 100, "dir": "up" },
    { "n": "Micron (mié.)", "v": "+11,1 %", "pct": 100, "dir": "up" },
    { "n": "Coinbase (mié.)", "v": "≈ +9 %", "pct": 82, "dir": "up" },
    { "n": "Kospi (hoy)", "v": "+1,8 / +3,5 %", "pct": 30, "dir": "up" },
    { "n": "Broadcom (fuera de hora)", "v": "+2 / +4 %", "pct": 30, "dir": "up" },
    { "n": "Nvidia (mié.)", "v": "+2,28 %", "pct": 21, "dir": "up" },
    { "n": "Nasdaq (mié.)", "v": "+0,16 %", "pct": 2, "dir": "up" },
    { "n": "Futuro NQ (04:54)", "v": "−1,12 %", "pct": 10, "dir": "dn" },
    { "n": "Microsoft (mié.)", "v": "−3,98 %", "pct": 36, "dir": "dn" },
    { "n": "Adobe (fuera de hora)", "v": "−4,5 %", "pct": 41, "dir": "dn" },
    { "n": "Lululemon (mié.)", "v": "≈ −6 %", "pct": 55, "dir": "dn" }
  ],
  "fuerza_nota": "Miércoles: Vista Global. Fuera de hora y futuro: Stocktwits y Reuters. Asia: Reuters, sesión en curso.",
  "niveles": [
    { "n": "Resistencia 3 · nivel psicológico", "v": "27.000", "tipo": "r" },
    { "n": "Resistencia 2 · liquidación del 27 nov", "v": "26.765", "tipo": "r" },
    { "n": "Resistencia 1 · Proptraderz / máx. decreciente del martes", "v": "26.638–26.710", "tipo": "r" },
    { "n": "Soporte 1 · Proptraderz", "v": "26.351–26.400", "tipo": "s" },
    { "n": "Precio premarket", "v": "— (−1,12 %)", "tipo": "precio" },
    { "n": "Soporte 2 · nivel psicológico", "v": "26.000", "tipo": "s" },
    { "n": "Soporte 3 · doble suelo de noviembre", "v": "24.976–25.027", "tipo": "s" }
  ],
  "niveles_nota": "Niveles del futuro NQ de diciembre (Proptraderz y Orderflowfutures); no he encontrado niveles nuevos ni la cotización del futuro en puntos. La posición del precio respecto a 26.351 es aproximada. Con el rollover a MNQH27, suma la prima del contrato de marzo a estos niveles. RSI: —.",
  "escenarios": {
    "principal": { "titulo": "Escenario principal · prueba de 26.000", "dir": "dn", "texto": "La Fed dura, la venta del software (Adobe) y el aviso de Nvidia empujan al futuro por debajo de 26.351–26.400. Si el IPC sale en línea o por encima, el precio busca 26.000.", "gatillo": "Gatillo: cierre de 30 min bajo 26.351 tras el IPC (14:30) o la apertura (15:30)" },
    "alternativo": { "titulo": "Alternativo · IPC suave y rebote", "dir": "up", "texto": "Un IPC por debajo de lo esperado (subyacente ≤ 0,1 % mensual) rebajaría las apuestas de subida en enero. Broadcom y los chips tirarían del índice de vuelta a 26.638–26.765 y a 27.000.", "gatillo": "Gatillo: cierre de 30 min sobre 26.710" },
    "invalidacion": "Invalidación: cierre de 4H sobre 27.000 anula el sesgo bajista; cierre diario bajo 26.000 abre el camino al doble suelo 24.976–25.027."
  },
  "intermercado": [
    { "n": "Brent", "v": "≈ 89,6–89,8", "c": "plano · WTI ≈ 82,2", "dir": "" },
    { "n": "Bono 10A EE. UU.", "v": "≈ 4,94–4,96 %", "c": "30A 5,32 %", "dir": "dn" },
    { "n": "Oro", "v": "≈ 3.865", "c": "+1,8 % ayer", "dir": "up" },
    { "n": "USD/JPY", "v": "≈ 161,0–161,15", "c": "el yen, en mínimos desde la intervención de hace 4 meses · DXY ≈ 104,7", "dir": "up" },
    { "n": "VIX", "v": "20,57", "c": "−5,8 % ayer", "dir": "dn" },
    { "n": "Bitcoin", "v": "≈ 49.000–50.000", "c": "−2 % / +0,1 % según la hora", "dir": "" }
  ],
  "globales": "Asia rebota tras la Fed, con los chips: Kospi +1,8 / +3,5 %, Taiwán +2,4 %, Nikkei +0,5 / +1,8 % (las cifras varían según la hora), MSCI Asia-Pacífico sin Japón +0,8 / +1 %. El yen, en 161 por dólar, su nivel más débil en 4 meses. Europa abre a las 09:00.",
  "agenda": [
    { "h": "14:30", "e": "IPC de noviembre: est. 3,7 % interanual (subyacente 2,9 %); −0,1 % mensual (subyacente 0,2 %)", "imp": "alto" },
    { "h": "14:30", "e": "Peticiones semanales de subsidio por desempleo", "imp": "medio" },
    { "h": "15:30", "e": "Apertura de Wall Street", "imp": "medio" },
    { "h": "Hoy", "e": "Huang declara ante el Comité de Inteligencia de la Cámara", "imp": "alto" },
    { "h": "Hoy", "e": "Rollover habitual de MNQZ26 a MNQH27", "imp": "medio" },
    { "h": "11 dic", "e": "Confianza de la Univ. de Michigan (16:00)", "imp": "medio" },
    { "h": "18 dic", "e": "Vence MNQZ26", "imp": "medio" }
  ],
  "resultados": "Ayer tras el cierre: Broadcom (bate; +2 / +4 % fuera de hora) y Adobe (bate, pero previsión débil de 2027; −4,5 %). Hoy: Costco (fecha y hora: —). No he encontrado más resultados relevantes del Nasdaq 100 confirmados.",
  "pesados": [
    { "t": "NVDA", "v": "+2,28 % (132,82) · 10-Q presentado", "dir": "up" },
    { "t": "AAPL", "v": "—", "dir": "" },
    { "t": "MSFT", "v": "−3,98 % (457,89)", "dir": "dn" },
    { "t": "AMZN", "v": "—", "dir": "" },
    { "t": "META", "v": "—", "dir": "" },
    { "t": "GOOGL", "v": "−0,71 % (282,54)", "dir": "dn" },
    { "t": "TSLA", "v": "—", "dir": "" },
    { "t": "AVGO", "v": "+1,69 % · +2 / +4 % fuera de hora", "dir": "up" }
  ],
  "pesados_nota": "Cierres del miércoles según Vista Global (la propia página avisa de alguna incoherencia interna). Fuera de hora: Reuters y Stocktwits. Premarket: —.",
  "analisis": {
    "swing": {
      "dir": "dn",
      "marco": "Diario / 4H · días a semanas",
      "titulo": "Bajista: vender rebotes bajo 26.765",
      "texto": "La Fed confirma un ciclo de subidas en 2027 (≈ 4,6 %), en contra de las valoraciones de la IA y el software. La estructura sigue bajista con máximos decrecientes. Estrategia: vender rebotes a la resistencia mientras el precio no recupere 27.000. Haz el rollover a MNQH27 hoy o mañana y ajusta los niveles a la prima de marzo.",
      "entrada": "26.638–26.765 (rechazo en 4H)",
      "stop": "Cierre de 4H sobre 27.000",
      "objetivos": ["26.351", "26.000", "25.027"],
      "alternativa": "Alternativa alcista: un IPC suave con cierre diario sobre 27.000 anularía el escenario bajista (→ 27.137–27.394)."
    },
    "intradia": {
      "dir": "dn",
      "marco": "15 min / 30 min · solo hoy",
      "titulo": "Esperar al IPC; vender la ruptura de 26.351 o el rebote a 26.638",
      "texto": "No operar antes de las 14:30. Si el IPC sale en línea o caliente y el precio cierra 30 min bajo 26.351, vender. Si sale suave y el precio rebota, esperar a 26.638–26.710 para vender con rechazo. Ojo a los titulares de Huang durante la sesión.",
      "entrada": "Ruptura de 26.351 (cierre de 30 min) o rechazo en 26.638–26.710",
      "stop": "26.430 (ruptura) o 26.780 (rechazo)",
      "objetivos": ["26.200", "26.000", "25.800"],
      "alternativa": "Si el precio cierra 30 min sobre 26.765 tras el IPC, se anulan los cortos: largos tácticos hacia 27.000."
    },
    "nota": "Análisis propio a partir de los niveles publicados (Proptraderz, Orderflowfutures) y la estructura de price action. No incluye tamaño de posición ni gestión de riesgo personal."
  },
  "aviso_horario": "Rollover: hoy, jueves 10 de diciembre, es el día habitual para pasar de MNQZ26 a MNQH27 (marzo 2027). MNQZ26 vence el viernes 18. El contrato de marzo cotiza con prima sobre el de diciembre: ajusta los niveles al cambiar de contrato.",
  "fuentes": [
    { "n": "Vista Global (cierre del miércoles, Fed, pesados)", "url": "https://vistapglobal.com/sp-500-dow-and-nasdaq-close-little-changed-as-the-fed-signals-more-hikes-bitcoin-gold-micron-and-chewy-in-focus-december-9-2026-ant-avgo-chwy-coin-eprx-jpm-modd-mu-nvda-ser-s/" },
    { "n": "Stocktwits vía TradingView (futuros, IPC, Adobe, Nvidia, Broadcom)", "url": "https://www.tradingview.com/news/stocktwits:c95bd83ee094b:0-nasdaq-dow-s-p-500-futures-slip-as-fed-delivers-rate-hike-cpi-looms-rivn-adbe-now-avgo-stocks-in-focus/" },
    { "n": "Reuters vía The Star (Asia, Nvidia, Broadcom, divisas)", "url": "https://www.thestar.com.my/business/business-news/2026/12/10/asia-markets-stage-relief-rally-as-fed-hikes-nvidia-files-10-q" },
    { "n": "Reuters vía Business Standard (Fed, futuros, bonos)", "url": "https://www.business-standard.com/amp/markets/news/asian-stocks-rise-as-fed-hikes-rates-nvidia-and-broadcom-lift-sentiment-126121000034_1.html" },
    { "n": "Proptraderz (niveles del futuro NQ)", "url": "https://www.proptraderz.com/nq-daily-trade-plan-2026-11-26-27/" }
  ]
};
