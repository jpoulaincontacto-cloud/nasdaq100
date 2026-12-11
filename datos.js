/* Datos del panel. La tarea diaria reescribe SOLO este fichero. */
window.PANEL = {
  "fecha": "Viernes 11 de diciembre de 2026",
  "actualizado": "08:08 (Madrid)",
  "contrato": "MNQH27",
  "contrato_nombre": "Micro E-mini Nasdaq-100 · referencia: marzo 2027 (MNQZ26 vence el viernes 18 dic; el rollover habitual fue ayer)",
  "horas": [
    { "n": "Apertura cash", "v": "15:30" },
    { "n": "Michigan", "v": "16:00" },
    { "n": "Cierre", "v": "22:00" }
  ],
  "precio": {
    "premarket": "≈ 25.857,75 (01:40 Madrid)",
    "cambio": "−0,44 % (03:15 Madrid)",
    "dir": "dn",
    "cierre_ayer": "— (futuro)",
    "gap": "≈ −114 pts (estimado a partir del %)",
    "gap_mnq": "≈ −228 $ por contrato MNQ (estimado)"
  },
  "sesgo": {
    "dir": "dn",
    "titulo": "Bajista: capitulación de la IA tras el IPC",
    "confianza": 3,
    "texto": "Ayer fue la peor sesión en meses: Nasdaq −3,03 % (23.334,34), Nasdaq 100 −3,25 %, S&P 500 −2,91 % (a un 9,9 % de su récord, casi en corrección), Dow −3,13 % (−1.587 puntos) y Russell −2,99 %. El IPC salió en línea (3,7 % general, 2,9 % subyacente), pero confirmó una inflación pegajosa: el mercado da ≈ 80 % de probabilidad a otra subida de la Fed en enero. A eso se sumaron los miedos sobre la financiación de la IA: Nscale frena su campus de West Virginia y pone en duda un compromiso de ≈ 45.000 M$ de Anthropic; el seguro de impago de Oracle cuesta más que la prima media de un bono basura; y el lunes se liberan ≈ 303 M de acciones de Anthropic. Nvidia cayó un 5,5 %; Apple, Microsoft y Alphabet, entre −3 % y −3,7 %. Solo Broadcom subió (+2 %). El VIX salta a 26,3. Esta noche Asia se hunde (Taiwán −5 %, Kospi −4,4 %, Nikkei −3 %) y el futuro cae otro 0,4 % (≈ 25.858). Hoy se vota en el Senado la financiación para evitar el cierre del Gobierno.",
    "condicion": "Bajista bajo 26.000–26.351. El objetivo natural es el doble suelo de noviembre, 24.976–25.027. Recuperar 26.351 daría un respiro."
  },
  "ayer": {
    "titulo": "Qué pasó ayer · jueves 10 dic",
    "etiqueta": "Nasdaq −3,03 %",
    "dir": "dn",
    "resumen": "Venta generalizada. Cierres:\n• Nasdaq: −3,03 % (23.334,34).\n• Nasdaq 100: −3,25 %.\n• S&P 500: −2,91 % (7.046,57).\n• Dow: −3,13 % (49.148,59).\n• Russell 2000: −2,99 % (2.653,03).\nTodos los sectores cayeron; tecnología −4,15 %, materiales −3,9 %, industriales −3,65 %. IPC de noviembre en línea: −0,1 % mensual y 3,7 % interanual; subyacente +0,2 % y 2,9 %. Huang declaró a puerta cerrada ante la Cámara y en su testimonio escrito calificó su conducta de «grave error personal». Nvidia −5,5 %, Alphabet −3,7 %, Microsoft −3,6 %, Apple −3,1 %, Amazon −3 %; Broadcom +2 % tras batir. Caterpillar, CoreWeave y Nebius, a la baja. Oro −2,3 %, bitcoin −5,3 % (≈ 47.360), DXY +1 % (105,75). Costco publicó tras el cierre: BPA 5,66 $ (4,50 un año antes), ventas 75.770 M$.",
    "indices": [
      { "n": "Nasdaq", "v": "−3,03 %", "dir": "dn" },
      { "n": "Nasdaq 100", "v": "−3,25 %", "dir": "dn" },
      { "n": "S&P 500", "v": "−2,91 %", "dir": "dn" },
      { "n": "Dow", "v": "−3,13 %", "dir": "dn" }
    ]
  },
  "noticias": [
    { "t": "IPC en línea (3,7 % / subyacente 2,9 %), pero inflación pegajosa: ≈ 80 % de probabilidad de otra subida de la Fed en enero", "v": "IPC", "dir": "dn" },
    { "t": "Miedo a la financiación de la IA: Nscale frena su campus de West Virginia (en duda un compromiso de ≈ 45.000 M$ de Anthropic) y el seguro de impago de Oracle se dispara", "v": "IA", "dir": "dn" },
    { "t": "El lunes 15 se liberan ≈ 303 M de acciones de Anthropic (≈ 21 % del capital flotante)", "v": "ANT", "dir": "dn" },
    { "t": "Huang, ante la Cámara: califica su conducta de «grave error personal» y propone que Nvidia conserve la propiedad de los sistemas de IA de los proveedores pequeños", "v": "NVDA −5,5 %", "dir": "dn" },
    { "t": "El Senado vota hoy la financiación temporal (hasta el 19 de marzo); si no se aprueba, el Gobierno cierra en la madrugada del sábado", "v": "cierre", "dir": "dn" },
    { "t": "Asia se desploma: Taiwán −5 %, Kospi −4,4 % (con pausa de la venta programada), Nikkei −3 %; el BoJ podría subir tipos la semana que viene", "v": "Asia", "dir": "dn" }
  ],
  "noticias_nota": "Futuro del Nasdaq 100: aktiencheck da 25.857,75 a las 19:40 ET (01:40 Madrid) y −0,44 % hacia las 21:15 ET (03:15 Madrid); no especifica el contrato (con el rollover, probablemente marzo). El gap en puntos es una estimación.",
  "estructura": {
    "h4": "Bajista con aceleración. Desde la falsa ruptura (≈ 27.700) el futuro ha perdido todos los soportes: 26.638, 26.351–26.400 y 26.000. Mínimos y máximos decrecientes, con una vela de capitulación ayer (−3,25 %). El siguiente soporte relevante es el doble suelo de noviembre, 24.976–25.027; antes, el nivel psicológico de 25.500. Atención: tras el rollover, los niveles del contrato de marzo difieren de los de diciembre.",
    "h1": "Bajista: el futuro sigue cediendo de noche (≈ 25.858). Resistencias de corto plazo: 26.000 y 26.351–26.400. Con el VIX en 26, cabe esperar rebotes bruscos de cobertura de cortos. Máx./mín. nocturnos: —."
  },
  "fuerza": [
    { "n": "Broadcom (jue.)", "v": "+1,99 %", "pct": 20, "dir": "up" },
    { "n": "VIX (jue.)", "v": "+26,5 %", "pct": 100, "dir": "up" },
    { "n": "Futuro NQ (03:15)", "v": "−0,44 %", "pct": 5, "dir": "dn" },
    { "n": "Hang Seng (hoy)", "v": "−1,2 %", "pct": 12, "dir": "dn" },
    { "n": "Nikkei (hoy)", "v": "−3,0 %", "pct": 30, "dir": "dn" },
    { "n": "Nasdaq 100 (jue.)", "v": "−3,25 %", "pct": 33, "dir": "dn" },
    { "n": "Tecnología (jue.)", "v": "−4,15 %", "pct": 42, "dir": "dn" },
    { "n": "Kospi (hoy)", "v": "−4,4 %", "pct": 44, "dir": "dn" },
    { "n": "Taiwán (hoy)", "v": "−5,1 %", "pct": 51, "dir": "dn" },
    { "n": "Nvidia (jue.)", "v": "−5,46 %", "pct": 55, "dir": "dn" },
    { "n": "SK Hynix (hoy)", "v": "−7 %", "pct": 70, "dir": "dn" }
  ],
  "fuerza_nota": "Jueves: Portfolio Terminal, Vista Global y aktiencheck. Asia: AP e investingLive, sesión en curso.",
  "niveles": [
    { "n": "Resistencia 3 · Proptraderz (contrato de dic.)", "v": "26.638–26.765", "tipo": "r" },
    { "n": "Resistencia 2 · Proptraderz (contrato de dic.)", "v": "26.351–26.400", "tipo": "r" },
    { "n": "Resistencia 1 · nivel psicológico", "v": "26.000", "tipo": "r" },
    { "n": "Precio premarket (01:40)", "v": "≈ 25.858", "tipo": "precio" },
    { "n": "Soporte 1 · nivel psicológico", "v": "25.500", "tipo": "s" },
    { "n": "Soporte 2 · doble suelo de noviembre (contrato de dic.)", "v": "24.976–25.027", "tipo": "s" }
  ],
  "niveles_nota": "Los niveles con nombre son del contrato de diciembre (Proptraderz, Orderflowfutures). No he encontrado niveles publicados para marzo (MNQH27), que cotiza con prima: compruébalos en tu gráfico. 26.000 y 25.500 son niveles redondos. RSI: —.",
  "escenarios": {
    "principal": { "titulo": "Escenario principal · continuación hacia 25.500–25.027", "dir": "dn", "texto": "La venta de la IA, la Fed dura y el riesgo de cierre del Gobierno mantienen la presión. Los rebotes a 26.000 se venden y el precio busca 25.500 y el doble suelo de noviembre (≈ 25.000).", "gatillo": "Gatillo: rechazo en 26.000 o cierre de 30 min bajo 25.800 tras la apertura cash (15:30)" },
    "alternativo": { "titulo": "Alternativo · rebote de cobertura de cortos", "dir": "up", "texto": "Tras una caída del 3 % con el VIX en 26, es habitual un rebote brusco de cortos, sobre todo si el Senado aprueba la financiación. El precio recupera 26.000 y llega a 26.351–26.400.", "gatillo": "Gatillo: cierre de 30 min sobre 26.000" },
    "invalidacion": "Invalidación: cierre de 4H sobre 26.400 frena la caída; cierre diario bajo 25.000 abre un tramo bajista mayor."
  },
  "intermercado": [
    { "n": "Brent", "v": "≈ 88,3", "c": "−2,1 % hoy · WTI ≈ 80,1", "dir": "dn" },
    { "n": "Bono 10A EE. UU.", "v": "≈ 4,93 %", "c": "plano", "dir": "" },
    { "n": "Oro", "v": "≈ 3.650–3.660", "c": "−2,3 % ayer · sigue cayendo", "dir": "dn" },
    { "n": "USD/JPY", "v": "≈ 161,6–161,7", "c": "EUR/USD 1,0771 · DXY 105,75", "dir": "up" },
    { "n": "VIX", "v": "26,3", "c": "+26,5 % ayer", "dir": "up" },
    { "n": "Bitcoin", "v": "≈ 46.900", "c": "−1,6 / −4 % hoy", "dir": "dn" }
  ],
  "globales": "Asia se desploma: Taiwán −5,1 / −5,3 %, Kospi −4,3 / −4,6 % (pausa de 5 minutos en la venta programada; SK Hynix −7 %, Samsung −5 %), Nikkei −3 / −3,2 % (≈ 58.000), Topix −2,4 %, ASX −2,3 %, Hang Seng −1,2 %, Shanghái −1 %. Netanyahu, destituido como primer ministro israelí; la Cámara de EE. UU. vota limitar la campaña militar en Irán. Europa abre a las 09:00.",
  "agenda": [
    { "h": "15:30", "e": "Apertura de Wall Street", "imp": "medio" },
    { "h": "16:00", "e": "Confianza de la Univ. de Michigan (est. 53,4 según IC Markets)", "imp": "medio" },
    { "h": "Hoy", "e": "El Senado vota la financiación temporal; si no se aprueba, el Gobierno cierra a las 05:59 del sábado", "imp": "alto" },
    { "h": "22:00+", "e": "Anuncio de la reconstitución anual del Nasdaq 100", "imp": "medio" },
    { "h": "15 dic", "e": "Se liberan ≈ 303 M de acciones de Anthropic (fin del bloqueo)", "imp": "medio" },
    { "h": "Próx. sem.", "e": "BoJ (Goldman espera una subida al 1,5 %)", "imp": "alto" },
    { "h": "18 dic", "e": "Vence MNQZ26 (cuádruple hora bruja)", "imp": "medio" }
  ],
  "resultados": "Ayer tras el cierre: Costco (BPA 5,66 $ frente a 4,50 $; ventas 75.770 M$; reacción fuera de hora: —). Hoy: no he encontrado resultados relevantes del Nasdaq 100 confirmados.",
  "pesados": [
    { "t": "NVDA", "v": "−5,46 %", "dir": "dn" },
    { "t": "AAPL", "v": "−3,08 %", "dir": "dn" },
    { "t": "MSFT", "v": "−3,56 %", "dir": "dn" },
    { "t": "AMZN", "v": "−2,97 %", "dir": "dn" },
    { "t": "META", "v": "—", "dir": "" },
    { "t": "GOOGL", "v": "−3,74 %", "dir": "dn" },
    { "t": "TSLA", "v": "—", "dir": "" },
    { "t": "AVGO", "v": "+1,99 %", "dir": "up" }
  ],
  "pesados_nota": "Cierres del jueves según Portfolio Terminal; no da META ni TSLA. Premarket: —.",
  "analisis": {
    "swing": {
      "dir": "dn",
      "marco": "Diario / 4H · días a semanas",
      "titulo": "Bajista: objetivos 26.351 y 26.000 alcanzados; queda el doble suelo",
      "texto": "Los cortos desde 26.638–26.765 han cumplido los dos primeros objetivos (26.351 y 26.000). Conviene asegurar parte y bajar el stop a 26.400. El siguiente objetivo es el doble suelo de noviembre (≈ 25.000), donde se decidirá si hay suelo de nuevo o un tramo bajista mayor. No abrir cortos nuevos en mínimos: esperar rebotes a 26.000–26.351. Si ya estás en MNQH27, recalcula los niveles con la prima de marzo.",
      "entrada": "26.000–26.351 (rechazo en 4H) para cortos nuevos",
      "stop": "Cierre de 4H sobre 26.400",
      "objetivos": ["25.500", "25.027", "24.976"],
      "alternativa": "Alternativa: si el doble suelo 24.976–25.027 aguanta con un giro diario, sería zona de largos de swing con stop bajo 24.900."
    },
    "intradia": {
      "dir": "dn",
      "marco": "15 min / 30 min · solo hoy",
      "titulo": "Vender rebotes a 26.000; cuidado con los latigazos",
      "texto": "VIX en 26, viernes y votación en el Senado: día propenso a rebotes bruscos. Plan: vender un rebote a 26.000 con rechazo en 15 min, o la ruptura de 25.800 con cierre de 30 min. Tamaño reducido. Si el Senado aprueba la financiación, puede haber un rebote fuerte de cortos.",
      "entrada": "26.000 (rechazo en 15 min) o ruptura de 25.800",
      "stop": "26.080 (o 25.880 si se entra en la ruptura)",
      "objetivos": ["25.700", "25.500", "25.300"],
      "alternativa": "Si el precio cierra 30 min sobre 26.000, se anulan los cortos: largos tácticos hacia 26.200 y 26.351."
    },
    "nota": "Análisis propio a partir de los niveles publicados (Proptraderz, Orderflowfutures), niveles redondos y la estructura de price action. No incluye tamaño de posición ni gestión de riesgo personal."
  },
  "aviso_horario": "Rollover: la referencia pasa a MNQH27 (marzo 2027). MNQZ26 vence el viernes 18 de diciembre. El contrato de marzo cotiza con prima sobre el de diciembre: ajusta los niveles.",
  "fuentes": [
    { "n": "Vista Global (cierre del jueves, IPC, IA, Huang)", "url": "https://vistapglobal.com/stock-market-today-december-10-2026-dow-falls-1587-points-as-sticky-cpi-a-hawkish-fed-and-ai-funding-worries-rattle-wall-street-aapl-ant-avgo-bmy-cat-cost-eprx-googl-modd-nvda-psky/" },
    { "n": "Portfolio Terminal (sectores y pesados)", "url": "https://portfolio-terminal.com/markets/stock-market-close/december-10-2026" },
    { "n": "aktiencheck (futuros, Senado, Costco, agenda)", "url": "https://aktiencheck.de/artikel/wall-street-morning-briefing-december-11-2026-market-calendar-dow-jones-nasdaq" },
    { "n": "AP (Asia y materias primas)", "url": "https://www.news4jax.com/business/2026/12/11/asian-shares-sink-after-inflation-report-sends-us-stocks-tumbling/" },
    { "n": "investingLive (Asia, divisas, noticias)", "url": "https://investinglive.com/news/investinglive-asia-pacific-market-news-asia-catches-wall-street-s-perfect-storm/" },
    { "n": "Proptraderz (niveles del futuro NQ)", "url": "https://www.proptraderz.com/nq-daily-trade-plan-2026-11-26-27/" }
  ]
};
