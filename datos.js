/* Datos del panel. La tarea diaria reescribe SOLO este fichero. */
window.PANEL = {
  "fecha": "Viernes 25 de diciembre de 2026",
  "actualizado": "08:07 (Madrid)",
  "contrato": "MNQH27",
  "contrato_nombre": "Micro E-mini Nasdaq-100 · marzo 2027",
  "horas": [
    { "n": "Mercado", "v": "Cerrado (Navidad)" },
    { "n": "Reapertura", "v": "Lunes 28 dic" }
  ],
  "precio": {
    "premarket": "≈ 28.156,5",
    "cambio": "≈ +15 · +0,05 %",
    "dir": "",
    "cierre_ayer": "≈ 28.141 (miércoles, futuro de marzo, estimado)",
    "gap": "≈ +15 pts (plano)",
    "gap_mnq": "≈ +30 $ por contrato MNQ"
  },
  "sesgo": {
    "dir": "up",
    "titulo": "Alcista: rally de fin de año pese al PCE caliente",
    "confianza": 2,
    "texto": "Ayer el mercado ignoró un PCE caliente. El subyacente interanual subió al 3,4 % (máximo en 3 años) y el general al 3,8 %, por encima del 3,7 % esperado. Aun así: Nasdaq +1,14 % (25.028,96), Nasdaq 100 +1,2 %, S&P 500 +0,82 % (7.378,44, mejor cierre desde el 3 de diciembre) y Dow +0,65 %, por encima de 50.000 (50.106). Nvidia subió un 4,4 % y Broadcom un 2,8 %, y Anthropic rebotó un 11 %. El petróleo cayó un 3,6 % y el VIX se hundió a 15,73. EE. UU. y China prorrogan su tregua comercial 6 meses, hasta julio de 2027. El futuro del NQ de marzo cotiza ≈ 28.156 (+0,05 %), sobre el soporte de 28.000 y bajo la resistencia de 28.279. Hoy hay sesión reducida por Nochebuena (cierre a las 19:00 Madrid) y mañana el mercado está cerrado. Riesgo: el 10 años sigue en el 5,03 % y la Fed apunta a otra subida en enero.",
    "condicion": "Alcista sobre 28.000. Pérdida de 28.000 → 27.800. Superar 28.279 → 28.500."
  },
  "ayer": {
    "titulo": "Qué pasó ayer · miércoles 23 dic",
    "etiqueta": "Nasdaq +1,14 %",
    "dir": "up",
    "resumen": "Rebote de fin de año. Cierres:\n• Nasdaq: +1,14 % (25.028,96).\n• Nasdaq 100: +1,2 %.\n• S&P 500: +0,82 % (7.378,44), mejor cierre desde el 3 de diciembre.\n• Dow: +0,65 % (50.106,46), sobre 50.000.\n• Russell 2000: +0,45 % (2.688,78).\nPCE de noviembre: general 3,8 % interanual (esperado 3,7 %); subyacente 3,4 % interanual, máximo en 3 años (mensual +0,2 % según Saxo, +0,3 % según Vista Global). PIB final del 3T: 4,3 % (en línea). Nvidia +4,4 %, Broadcom +2,8 %, Anthropic +11 % (152,91 $), Super Micro +5,5 %. El VIX bajó a 15,73 (−9,3 %), el WTI cayó un 3,6 % (81,3 $), el oro subió un 0,8 % y el bitcoin cayó un 2,3 %. El 10 años terminó en el 5,03 %.",
    "indices": [
      { "n": "Nasdaq", "v": "+1,14 %", "dir": "up" },
      { "n": "Nasdaq 100", "v": "+1,2 %", "dir": "up" },
      { "n": "S&P 500", "v": "+0,82 %", "dir": "up" },
      { "n": "Dow", "v": "+0,65 %", "dir": "up" }
    ]
  },
  "noticias": [
    { "t": "PCE caliente: el subyacente sube al 3,4 % interanual (máximo en 3 años) y el general al 3,8 % (esperado 3,7 %); el mercado lo ignora", "v": "PCE 3,4 %", "dir": "dn" },
    { "t": "El Dow supera los 50.000 y el S&P 500 marca su mejor cierre desde el 3 de diciembre", "v": "Dow 50.106", "dir": "up" },
    { "t": "EE. UU. y China prorrogan su tregua comercial seis meses, hasta julio de 2027", "v": "tregua", "dir": "up" },
    { "t": "Nvidia sube un 4,4 % pese a la rebaja de rating de S&P; Anthropic rebota un 11 %", "v": "NVDA +4,4 %", "dir": "up" },
    { "t": "El petróleo cae un 3,6 % (WTI 81,3 $) y el VIX se hunde a 15,73", "v": "VIX 15,7", "dir": "up" },
    { "t": "Hoy: sesión reducida por Nochebuena (cierre a las 13:00 ET / 19:00 Madrid); mañana, Navidad, mercado cerrado", "v": "festivo", "dir": "" }
  ],
  "noticias_nota": "Futuro del Nasdaq 100: Goodreturns da ≈ 28.156,5 (+15,25 puntos, +0,05 %), sin hora indicada. El cierre del miércoles está calculado a partir de esa cotización. El PCE subyacente mensual difiere según la fuente (+0,2 % en Saxo y +0,3 % en Vista Global).",
  "estructura": {
    "h4": "Alcista. El retroceso del martes encontró soporte y el miércoles el precio volvió sobre 28.000; el contrato de marzo cotiza ≈ 28.156. Siguen los mínimos crecientes desde el giro de la semana del 14. Resistencia en 28.279 y después 28.500; soporte en 28.000 y 27.800–27.838.",
    "h1": "Lateral estrecho (+0,05 %) en la víspera de Navidad, entre 28.000 y 28.279. Sesión reducida: poco volumen. Máx./mín. nocturnos: —."
  },
  "fuerza": [
    { "n": "Anthropic (mié.)", "v": "+10,92 %", "pct": 100, "dir": "up" },
    { "n": "Super Micro (mié.)", "v": "+5,5 %", "pct": 50, "dir": "up" },
    { "n": "Nvidia (mié.)", "v": "+4,4 %", "pct": 40, "dir": "up" },
    { "n": "Broadcom (mié.)", "v": "+2,8 %", "pct": 26, "dir": "up" },
    { "n": "Kospi (hoy, apertura)", "v": "+1,3 %", "pct": 12, "dir": "up" },
    { "n": "Nasdaq 100 (mié.)", "v": "+1,2 %", "pct": 11, "dir": "up" },
    { "n": "ASX (hoy)", "v": "+0,6 %", "pct": 6, "dir": "up" },
    { "n": "Futuro NQ (noche)", "v": "+0,05 %", "pct": 1, "dir": "" },
    { "n": "Bitcoin (mié.)", "v": "−2,27 %", "pct": 21, "dir": "dn" },
    { "n": "WTI (mié.)", "v": "−3,6 %", "pct": 33, "dir": "dn" },
    { "n": "VIX (mié.)", "v": "−9,34 %", "pct": 86, "dir": "dn" }
  ],
  "fuerza_nota": "Miércoles: Vista Global, Saxo y Goodreturns. Asia: Saxo, sesión reducida en curso.",
  "niveles": [
    { "n": "Resistencia 2 · nivel redondo", "v": "28.500", "tipo": "r" },
    { "n": "Resistencia 1 · extensión Proptraderz (contrato de dic.)", "v": "28.279", "tipo": "r" },
    { "n": "Precio premarket", "v": "≈ 28.156,5", "tipo": "precio" },
    { "n": "Cierre del miércoles (estimado)", "v": "≈ 28.141", "tipo": "ref" },
    { "n": "Soporte 1 · nivel redondo", "v": "28.000", "tipo": "s" },
    { "n": "Soporte 2 · máx. decreciente previo (contrato de dic.)", "v": "27.810–27.838", "tipo": "s" },
    { "n": "Soporte 3 · nivel redondo", "v": "27.500", "tipo": "s" }
  ],
  "niveles_nota": "No he encontrado niveles publicados del contrato de marzo (MNQH27). 28.000, 28.500 y 27.500 son niveles redondos; 28.279 y 27.810–27.838 son niveles orientativos de Proptraderz del contrato de diciembre. RSI: —.",
  "escenarios": {
    "principal": { "titulo": "Escenario principal · rango estrecho de Nochebuena", "dir": "up", "texto": "Sesión corta y con poco volumen: el precio se mueve entre 28.000 y 28.279 con sesgo ligeramente alcista (rally de Santa Claus, tregua con China).", "gatillo": "Gatillo: cierre de 30 min sobre 28.279 para extender hacia 28.400–28.500" },
    "alternativo": { "titulo": "Alternativo · recogida de beneficios antes del puente", "dir": "dn", "texto": "Algunos cierran posiciones antes de dos días sin mercado: el precio pierde 28.000 y retrocede a 27.800–27.838.", "gatillo": "Gatillo: cierre de 30 min bajo 28.000" },
    "invalidacion": "Invalidación: cierre de 4H bajo 27.500 pondría en duda el giro alcista; cierre diario sobre 28.500 abre continuación."
  },
  "intermercado": [
    { "n": "Brent", "v": "≈ 90,65", "c": "−3,46 % ayer · WTI ≈ 81,3", "dir": "dn" },
    { "n": "Bono 10A EE. UU.", "v": "≈ 5,02–5,03 %", "c": "30A 5,42 %", "dir": "" },
    { "n": "Oro", "v": "≈ 3.620–3.638", "c": "+0,7 / +0,85 % ayer", "dir": "up" },
    { "n": "USD/JPY", "v": "≈ 161,7", "c": "DXY +0,23 % · EUR/USD −0,22 %", "dir": "up" },
    { "n": "VIX", "v": "15,73", "c": "−9,34 % ayer", "dir": "dn" },
    { "n": "Bitcoin", "v": "≈ 46.893", "c": "−2,27 % ayer", "dir": "dn" }
  ],
  "globales": "Asia al alza en una jornada corta de Nochebuena: MSCI Asia-Pacífico +0,5 %, Kospi +1,3 % en la apertura (5.293), ASX +0,6 % (9.020; sesión reducida). Ayer, Hang Seng +1,6 %, Nikkei −1,3 % y Taiwán −3,6 %. Muchas bolsas europeas cierran pronto o no abren hoy.",
  "agenda": [
    { "h": "14:30", "e": "Peticiones semanales de subsidio por desempleo", "imp": "medio" },
    { "h": "15:30", "e": "Apertura de Wall Street (sesión reducida)", "imp": "medio" },
    { "h": "19:00", "e": "Cierre anticipado de NYSE y Nasdaq (13:00 ET); futuros: hora no confirmada en mis fuentes", "imp": "alto" },
    { "h": "25 dic", "e": "Navidad: mercado cerrado", "imp": "alto" },
    { "h": "28 dic", "e": "Reapertura normal", "imp": "bajo" }
  ],
  "resultados": "Hoy: no hay resultados relevantes del Nasdaq 100.",
  "pesados": [
    { "t": "NVDA", "v": "+4,4 %", "dir": "up" },
    { "t": "AAPL", "v": "—", "dir": "" },
    { "t": "MSFT", "v": "—", "dir": "" },
    { "t": "AMZN", "v": "—", "dir": "" },
    { "t": "META", "v": "—", "dir": "" },
    { "t": "GOOGL", "v": "≈ −0,2 % (289,42; dato contradictorio en la fuente)", "dir": "dn" },
    { "t": "TSLA", "v": "+0,47 % (394,02)", "dir": "up" },
    { "t": "AVGO", "v": "+2,8 %", "dir": "up" }
  ],
  "pesados_nota": "Miércoles: Saxo, Goodreturns y Vista Global (Vista da Nvidia ≈ +3 % y Broadcom ≈ +2 %; uso la cifra de Saxo y Goodreturns). Sin datos de Apple, Microsoft, Amazon ni Meta. Premarket: —.",
  "analisis": {
    "swing": {
      "dir": "up",
      "marco": "Diario / 4H · días a semanas",
      "titulo": "Alcista: mantener largos sobre 27.800",
      "texto": "El retroceso del martes se compró y el precio vuelve sobre 28.000, con mínimos crecientes. Si llevas largos desde 27.800–28.000, mantén el stop bajo 27.500 (cierre de 4H). Ojo: mañana no hay mercado y el fin de semana es largo; valora reducir tamaño antes del cierre de hoy. Objetivo de fin de año: 28.279–28.500.",
      "entrada": "27.800–28.000 en retrocesos (giro alcista en 4H)",
      "stop": "Cierre de 4H bajo 27.500",
      "objetivos": ["28.279", "28.500", "—"],
      "alternativa": "Alternativa bajista: cierre diario bajo 27.500 → corrección hacia 27.000."
    },
    "intradia": {
      "dir": "up",
      "marco": "15 min / 30 min · solo hoy",
      "titulo": "Sesión corta: solo comprar 28.000 con rechazo, o no operar",
      "texto": "Sesión reducida (cierre a las 19:00) y volumen mínimo. Plan: comprar solo si el precio retrocede a 28.000 con rechazo alcista en 15 min. Cerrar todo antes de las 18:45: no hay mercado mañana. Si no hay setup claro, no operar.",
      "entrada": "28.000 (rechazo alcista en 15 min)",
      "stop": "27.930",
      "objetivos": ["28.156", "28.279", "—"],
      "alternativa": "Si el precio cierra 30 min bajo 28.000, cortos tácticos hacia 27.838, también cerrados antes de las 18:45."
    },
    "nota": "Análisis propio a partir de niveles redondos, niveles de Proptraderz del contrato de diciembre (orientativos) y la estructura de price action. No incluye tamaño de posición ni gestión de riesgo personal."
  },
  "aviso_horario": "🎄 Hoy, viernes 25 de diciembre, Navidad: Wall Street y los futuros de CME están cerrados. No hay sesión ni datos. Reapertura normal el lunes 28 de diciembre. El resto del panel es el del jueves 24 por la mañana, antes de la sesión reducida.",
  "fuentes": [
    { "n": "Vista Global (cierre del miércoles, PCE, PIB, pesados, VIX)", "url": "https://vistapglobal.com/dow-closes-above-50000-as-year-end-rally-builds-hot-pce-inflation-fails-to-derail-stocks-ant-eprx-hack-nvda-modd-mp-ser-spcx-tsla/" },
    { "n": "Saxo (Nasdaq 100, PCE, tregua EE. UU.–China, Asia, bonos, divisas)", "url": "https://www.home.saxo/en-sg/content/articles/macro/asia-market-quick-take-24-december-2026-24122026" },
    { "n": "Goodreturns (futuros y horario de Nochebuena)", "url": "https://www.goodreturns.in/news/us-stock-markets-early-close-timings-on-christmas-eve-us-stock-futures-rise-dow-jones-nasdaq-sp500-1556233.html" },
    { "n": "Proptraderz (niveles del futuro NQ, contrato de dic.)", "url": "https://www.proptraderz.com/nq-daily-trade-plan-2026-11-26-27/" }
  ]
};
