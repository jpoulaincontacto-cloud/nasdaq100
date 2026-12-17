/* Datos del panel. La tarea diaria reescribe SOLO este fichero. */
window.PANEL = {
  "fecha": "Jueves 17 de diciembre de 2026",
  "actualizado": "08:07 (Madrid)",
  "contrato": "MNQH27",
  "contrato_nombre": "Micro E-mini Nasdaq-100 · marzo 2027 (MNQZ26 vence mañana, viernes 18 dic)",
  "horas": [
    { "n": "BoE", "v": "13:00" },
    { "n": "BCE", "v": "14:15" },
    { "n": "Philly Fed / subsidios", "v": "14:30" },
    { "n": "Apertura cash", "v": "15:30" }
  ],
  "precio": {
    "premarket": "— (en puntos) · +0,1 %",
    "cambio": "+0,1 % (IC Markets)",
    "dir": "up",
    "cierre_ayer": "— (futuro)",
    "gap": "≈ +25 pts (estimado, plano)",
    "gap_mnq": "≈ +50 $ por contrato MNQ (estimado)"
  },
  "sesgo": {
    "dir": "",
    "titulo": "Neutral: rebote fuerte de los chips contra la resistencia",
    "confianza": 2,
    "texto": "Ayer, el mejor día en semanas: Nasdaq +1,48 % (23.448,50), Nasdaq 100 ≈ +2 % (mayor subida desde finales de noviembre), S&P 500 +1,17 % (6.974,08), Dow +0,43 % y Russell +0,82 %. El SOX subió ≈ 6 %: AMD +9,3 %, Micron +7,9 %, Nvidia +3,4 %, Broadcom +3,1 %, META +3,1 %. Las ventas minoristas de noviembre salieron planas, porque la gasolina más barata ocultó un gasto subyacente más firme. El 10 años subió al 4,90 %, el euro cayó a mínimos desde marzo de 2025 y el oro se dejó un 2,65 %. Esta madrugada el futuro está casi plano (+0,1 %) y Asia sube con los chips (Nikkei +2 / +2,7 %, Kospi +2 %). Tras tres días de caída, el rebote lleva al precio a la zona de resistencia 26.000–26.351, donde se decide si es solo un rebote o un cambio de tendencia. Hoy deciden el BoE y el BCE (se esperan +25 pb); mañana, el BoJ y la cuádruple hora bruja.",
    "condicion": "Bajista mientras no haya un cierre de 4H sobre 26.400; por encima, el sesgo pasa a alcista (→ 26.638–26.765). Rechazo en 26.000–26.351 → vuelta a 25.800 y 25.500."
  },
  "ayer": {
    "titulo": "Qué pasó ayer · miércoles 16 dic",
    "etiqueta": "Nasdaq +1,48 %",
    "dir": "up",
    "resumen": "Rebote liderado por los chips. Cierres:\n• Nasdaq: +1,48 % (23.448,50).\n• Nasdaq 100: ≈ +2 %.\n• S&P 500: +1,17 % (6.974,08).\n• Dow: +0,43 % (47.916,42).\n• Russell 2000: +0,82 % (2.606,77).\nTecnología +3 %, SOX ≈ +6 %. AMD +9,3 %, Micron +7,9 %, Nvidia +3,4 %, Broadcom +3,1 %, META +3,1 %. Apple −0,3 % y Tesla −0,7 %. Ventas minoristas de noviembre: planas en el mes. El VIX bajó a 23,77, el 10 años subió al 4,90 %, el oro cayó un 2,65 % y el Brent subió un 3,6 % (≈ 86 $). El dólar subió un 0,8 %. Futuro NQ: cierre —.",
    "indices": [
      { "n": "Nasdaq", "v": "+1,48 %", "dir": "up" },
      { "n": "Nasdaq 100", "v": "≈ +2 %", "dir": "up" },
      { "n": "S&P 500", "v": "+1,17 %", "dir": "up" },
      { "n": "SOX", "v": "≈ +6 %", "dir": "up" }
    ]
  },
  "noticias": [
    { "t": "Los chips se disparan: SOX ≈ +6 %, AMD +9,3 %, Micron +7,9 %, Nvidia +3,4 %; el Nasdaq 100 vive su mejor día desde finales de noviembre", "v": "NQ ≈ +2 %", "dir": "up" },
    { "t": "Ventas minoristas de noviembre planas: la gasolina más barata ocultó un gasto subyacente más firme", "v": "0,0 %", "dir": "" },
    { "t": "Hoy deciden el BoE (13:00) y el BCE (14:15): se esperan subidas de 25 pb; el euro, en mínimos desde marzo de 2025", "v": "BCE / BoE", "dir": "dn" },
    { "t": "Mañana: BoJ (se espera +25 pb) y cuádruple hora bruja con el vencimiento de MNQZ26", "v": "viernes", "dir": "" },
    { "t": "Resultados: Micron (hoy según Saxo), Accenture, Nike y BlackBerry", "v": "MU", "dir": "" },
    { "t": "Asia sigue a los chips: Nikkei +2 / +2,7 %, Kospi +2 %; Hang Seng −0,3 / −0,7 %", "v": "Asia", "dir": "up" }
  ],
  "noticias_nota": "Futuro del Nasdaq 100: IC Markets da +0,1 % sin hora ni cotización en puntos; Saxo no da cifra. El gap es una estimación. Nasdaq 100 de ayer (≈ +2 %) y SOX (≈ +6 %): Saxo.",
  "estructura": {
    "h4": "Bajista en revisión. Tras tres días de caída desde el máximo decreciente bajo 26.351, el rebote del miércoles (≈ +2 % en el Nasdaq 100) lleva al precio a la zona de resistencia 26.000–26.351. Si un cierre de 4H la supera, se rompe la secuencia de máximos decrecientes y el foco pasa a 26.638–26.765. Si la rechaza, se confirma otro máximo decreciente. Comprueba los niveles de MNQH27 en tu gráfico.",
    "h1": "Alcista de corto plazo: mínimos crecientes desde el miércoles. Lateral nocturno (+0,1 %) bajo la resistencia. Máx./mín. nocturnos: —."
  },
  "fuerza": [
    { "n": "AMD (mié.)", "v": "+9,30 %", "pct": 100, "dir": "up" },
    { "n": "Micron (mié.)", "v": "+7,87 %", "pct": 85, "dir": "up" },
    { "n": "SOX (mié.)", "v": "≈ +6 %", "pct": 65, "dir": "up" },
    { "n": "Nvidia (mié.)", "v": "+3,41 %", "pct": 37, "dir": "up" },
    { "n": "Broadcom (mié.)", "v": "+3,07 %", "pct": 33, "dir": "up" },
    { "n": "Nikkei (hoy)", "v": "+2 / +2,7 %", "pct": 25, "dir": "up" },
    { "n": "Nasdaq 100 (mié.)", "v": "≈ +2 %", "pct": 22, "dir": "up" },
    { "n": "Futuro NQ (noche)", "v": "+0,1 %", "pct": 1, "dir": "up" },
    { "n": "Tesla (mié.)", "v": "−0,72 %", "pct": 8, "dir": "dn" },
    { "n": "Euro (mié.)", "v": "−0,89 %", "pct": 10, "dir": "dn" },
    { "n": "Oro (mié.)", "v": "−2,65 %", "pct": 29, "dir": "dn" }
  ],
  "fuerza_nota": "Miércoles: Portfolio Terminal y Saxo. Asia: IC Markets y Saxo, sesión en curso (las cifras varían según la fuente).",
  "niveles": [
    { "n": "Resistencia 3 · Proptraderz (contrato de dic.)", "v": "26.638–26.765", "tipo": "r" },
    { "n": "Resistencia 2 · Proptraderz (contrato de dic.)", "v": "26.351–26.400", "tipo": "r" },
    { "n": "Resistencia 1 · nivel psicológico", "v": "26.000", "tipo": "r" },
    { "n": "Precio premarket", "v": "— (+0,1 %)", "tipo": "precio" },
    { "n": "Soporte 1 · mínimo nocturno del 11 dic (aprox.)", "v": "≈ 25.800–25.858", "tipo": "s" },
    { "n": "Soporte 2 · nivel psicológico", "v": "25.500", "tipo": "s" },
    { "n": "Soporte 3 · doble suelo de noviembre (contrato de dic.)", "v": "24.976–25.027", "tipo": "s" }
  ],
  "niveles_nota": "No he encontrado la cotización en puntos ni niveles publicados de MNQH27, que cotiza con prima sobre diciembre: compruébalos en tu gráfico. Niveles con nombre: Proptraderz y Orderflowfutures (diciembre); el resto son niveles redondos. RSI: —.",
  "escenarios": {
    "principal": { "titulo": "Escenario principal · prueba de 26.000–26.351 y decisión", "dir": "", "texto": "El precio prueba la resistencia 26.000–26.351. Con BCE y BoE subiendo tipos y la cuádruple hora bruja mañana, lo más probable es un rango con volatilidad bajo 26.400. Un rechazo claro abriría cortos hacia 25.800.", "gatillo": "Gatillo: rechazo en 26.000–26.351 con cierre de 30 min por debajo tras la apertura (15:30)" },
    "alternativo": { "titulo": "Alternativo · ruptura alcista", "dir": "up", "texto": "Si los chips mantienen el impulso (Micron, Asia fuerte), el precio supera 26.400 con cierre de 4H: se rompe la secuencia bajista y el foco pasa a 26.638–26.765.", "gatillo": "Gatillo: cierre de 30 min y de 4H sobre 26.400" },
    "invalidacion": "Invalidación: cierre de 4H sobre 26.400 anula el sesgo bajista de swing; cierre diario bajo 25.500 abre el doble suelo 24.976–25.027."
  },
  "intermercado": [
    { "n": "Brent", "v": "≈ 86–88", "c": "+3,6 % ayer · WTI ≈ 79,5", "dir": "up" },
    { "n": "Bono 10A EE. UU.", "v": "≈ 4,90–4,94 %", "c": "+7 pb ayer · 30A 5,30 %", "dir": "up" },
    { "n": "Oro", "v": "≈ 3.618–3.700", "c": "−2,65 % ayer · rebota hoy", "dir": "" },
    { "n": "USD/JPY", "v": "≈ 162,25", "c": "EUR/USD en mínimos desde marzo de 2025 · DXY +0,8 %", "dir": "up" },
    { "n": "VIX", "v": "23,77", "c": "−1,63 ayer", "dir": "dn" },
    { "n": "Bitcoin", "v": "—", "c": "IBIT −3,5 % ayer", "dir": "dn" }
  ],
  "globales": "Asia al alza con los chips: Nikkei +2 / +2,7 %, Kospi +2 %, ASX +0,2 / +0,4 %, CSI 300 +0,3 %. A la baja, Hang Seng −0,3 / −0,7 % y Shanghái −0,1 %. Hoy, BoE (13:00) y BCE (14:15), con subidas de 25 pb esperadas; mañana, BoJ. Europa abre a las 09:00.",
  "agenda": [
    { "h": "13:00", "e": "Bank of England (se espera +25 pb)", "imp": "alto" },
    { "h": "14:15", "e": "BCE (se espera +25 pb)", "imp": "alto" },
    { "h": "14:30", "e": "Philly Fed, subsidios por desempleo, precios de importación, viviendas iniciadas", "imp": "medio" },
    { "h": "15:30", "e": "Apertura de Wall Street", "imp": "medio" },
    { "h": "Hoy", "e": "Resultados: Micron (según Saxo), Accenture, Nike, BlackBerry, General Mills, CarMax", "imp": "alto" },
    { "h": "18 dic", "e": "BoJ (se espera +25 pb); cuádruple hora bruja y vencimiento de MNQZ26", "imp": "alto" },
    { "h": "21 dic", "e": "Anthropic entra en el Nasdaq 100", "imp": "medio" }
  ],
  "resultados": "Hoy: Micron (Saxo lo sitúa hoy; hora: —), Accenture, Nike, BlackBerry, General Mills, Cintas y CarMax.",
  "pesados": [
    { "t": "NVDA", "v": "+3,41 %", "dir": "up" },
    { "t": "AAPL", "v": "−0,34 %", "dir": "dn" },
    { "t": "MSFT", "v": "0,00 %", "dir": "" },
    { "t": "AMZN", "v": "−0,23 %", "dir": "dn" },
    { "t": "META", "v": "+3,07 %", "dir": "up" },
    { "t": "GOOGL", "v": "+1,31 %", "dir": "up" },
    { "t": "TSLA", "v": "−0,72 %", "dir": "dn" },
    { "t": "AVGO", "v": "+3,07 %", "dir": "up" }
  ],
  "pesados_nota": "Cierres del miércoles según Portfolio Terminal; la página da dos cifras distintas para META. Premarket: —.",
  "analisis": {
    "swing": {
      "dir": "dn",
      "marco": "Diario / 4H · días a semanas",
      "titulo": "Bajista en revisión: se decide en 26.000–26.400",
      "texto": "El rebote del miércoles (≈ +2 % en el Nasdaq 100) devuelve el precio a la resistencia clave. Si llevas cortos, mantén el stop en 26.400 (cierre de 4H): si salta, la estructura bajista queda anulada. Para cortos nuevos, espera un rechazo claro en 26.000–26.351. La cuádruple hora bruja de mañana puede distorsionar los precios. Recalcula los niveles en MNQH27.",
      "entrada": "26.000–26.351 (rechazo en 4H)",
      "stop": "Cierre de 4H sobre 26.400",
      "objetivos": ["25.800", "25.500", "25.027"],
      "alternativa": "Alternativa alcista: cierre de 4H sobre 26.400 → largos de swing en el retesteo de 26.351–26.400, con objetivos 26.638–26.765 y 27.000."
    },
    "intradia": {
      "dir": "",
      "marco": "15 min / 30 min · solo hoy",
      "titulo": "Bancos centrales por la mañana: operar la reacción en 26.000–26.400",
      "texto": "Sin posiciones nuevas entre las 13:00 (BoE) y las 14:45 (BCE y datos de EE. UU.). Después, en la zona 26.000–26.351: rechazo en 15 min → corto; cierre de 30 min sobre 26.400 → largo en el retesteo. Tamaño reducido: víspera de la cuádruple hora bruja.",
      "entrada": "Rechazo en 26.000–26.351 (corto) o retesteo de 26.400 tras ruptura (largo)",
      "stop": "26.420 (corto) / 26.330 (largo)",
      "objetivos": ["Corto: 25.900 / 25.800", "Largo: 26.550 / 26.638", "—"],
      "alternativa": "Si el precio se queda en rango sin tocar la zona, no operar: día de bancos centrales y vencimientos."
    },
    "nota": "Análisis propio a partir de los niveles publicados (Proptraderz, Orderflowfutures), niveles redondos y la estructura de price action. No incluye tamaño de posición ni gestión de riesgo personal."
  },
  "aviso_horario": "Rollover: la referencia es MNQH27 (marzo 2027). MNQZ26 vence mañana, viernes 18 de diciembre (cuádruple hora bruja). Si aún tienes posiciones en diciembre, ciérralas o rueda hoy.",
  "fuentes": [
    { "n": "Portfolio Terminal (cierre del miércoles, sectores y pesados)", "url": "https://portfolio-terminal.com/markets/stock-market-close/december-16-2026" },
    { "n": "Saxo (Nasdaq 100, SOX, ventas minoristas, divisas, bonos, agenda)", "url": "https://www.home.saxo/en-sg/content/articles/macro/asia-market-quick-take--17-december-2026-17122026" },
    { "n": "IC Markets (futuros, Asia, materias primas, agenda)", "url": "https://www.icmarkets.com.au/blog/us-stock-futures-edge-higher-after-tech-rebound-17th-december-2026-ic-markets/" },
    { "n": "Proptraderz (niveles del futuro NQ)", "url": "https://www.proptraderz.com/nq-daily-trade-plan-2026-11-26-27/" }
  ]
};
