/* Datos del panel. La tarea diaria reescribe SOLO este fichero. */
window.PANEL = {
  "fecha": "Martes 22 de diciembre de 2026",
  "actualizado": "08:08 (Madrid)",
  "contrato": "MNQH27",
  "contrato_nombre": "Micro E-mini Nasdaq-100 · marzo 2027",
  "horas": [
    { "n": "Apertura cash", "v": "15:30" },
    { "n": "Confianza del consumidor", "v": "16:00" },
    { "n": "Subasta de bonos a 20 años", "v": "19:00" },
    { "n": "Cierre", "v": "22:00" }
  ],
  "precio": {
    "premarket": "— (en puntos) · −0,41 / −0,5 %",
    "cambio": "≈ −117 pts · −0,41 % (06:22 Madrid)",
    "dir": "dn",
    "cierre_ayer": "— (futuro de marzo)",
    "gap": "≈ −117 pts (bajista leve)",
    "gap_mnq": "≈ −234 $ por contrato MNQ"
  },
  "sesgo": {
    "dir": "up",
    "titulo": "Alcista con pausa: cuarta sesión al alza y retroceso nocturno",
    "confianza": 2,
    "texto": "Ayer, cuarto día de subidas: S&P 500 +0,66 % (7.349,16), Nasdaq +0,52 % (25.017,28, de nuevo sobre 25.000), Dow +0,45 % (49.799,83). Subieron Alphabet (+2,6 %, por su modelo Gemini Helium), Microsoft (≈ +2 %), META (≈ +2,3 %), Amazon (≈ +1,4 %) y Broadcom (≈ +2 %). Anthropic cayó ≈ 7 % (148,50 $) en su primer día en el Nasdaq 100, por la recogida de beneficios y su plan de restringir el uso de sus modelos más avanzados. Esta madrugada el futuro del NQ cae un 0,4–0,5 %: el 10 años supera el 5 % (máximo de dos semanas), el dólar se acerca a máximos desde febrero de 2025 y el mercado da ≈ 85 % de probabilidad a otra subida de la Fed en enero. Asia sigue fuerte (Taiwán ≈ +3 %, Nikkei +1,7 %). La estructura diaria sigue alcista: un retroceso a 28.000 sería sano. Hoy, confianza del consumidor (16:00); mañana, PCE y PIB.",
    "condicion": "Alcista mientras aguante 27.800–28.000. Pérdida de 27.800 → 27.500. Superar 28.279–28.500 → continuación."
  },
  "ayer": {
    "titulo": "Qué pasó ayer · lunes 21 dic",
    "etiqueta": "Nasdaq +0,52 %",
    "dir": "up",
    "resumen": "Cuarta sesión al alza, liderada por las megacaps. Cierres:\n• S&P 500: +0,66 % (7.349,16).\n• Nasdaq: +0,52 % (25.017,28).\n• Dow: +0,45 % (49.799,83).\n• Nasdaq 100 y Russell 2000: —.\nAlphabet +2,6 % por la buena acogida de su modelo Gemini Helium. Microsoft, Apple, META, Amazon y Broadcom, al alza. Anthropic −7 % (148,50 $) en su estreno en el Nasdaq 100. Cars.com +32 % por su compra por Capital One; Vistra +6,7 % por su acuerdo energético con Amazon. El 10 años superó el 5 % y el oro cayó ≈ 0,9 % (≈ 3.619). Futuro NQ: cierre —.",
    "indices": [
      { "n": "Nasdaq", "v": "+0,52 %", "dir": "up" },
      { "n": "S&P 500", "v": "+0,66 %", "dir": "up" },
      { "n": "Dow", "v": "+0,45 %", "dir": "up" },
      { "n": "Anthropic", "v": "≈ −7 %", "dir": "dn" }
    ]
  },
  "noticias": [
    { "t": "Anthropic cae ≈ 7 % en su primer día en el Nasdaq 100, por la recogida de beneficios y su plan de restringir el uso de sus modelos más avanzados", "v": "ANT −7 %", "dir": "dn" },
    { "t": "Alphabet sube un 2,6 % por la buena acogida de Gemini Helium (más rendimiento a menor coste)", "v": "GOOGL +2,6 %", "dir": "up" },
    { "t": "El 10 años vuelve a superar el 5 % (máximo de dos semanas) y el dólar se acerca a máximos desde febrero de 2025", "v": "10A > 5 %", "dir": "dn" },
    { "t": "≈ 85 % de probabilidad de otra subida de la Fed en enero", "v": "Fed", "dir": "dn" },
    { "t": "Mañana: PCE de noviembre, PIB final del 3T, bienes duraderos, renta y gasto personal", "v": "PCE", "dir": "" },
    { "t": "Vistra sube un 6,7 % por su acuerdo energético con Amazon; Cars.com +32 % por su compra por Capital One", "v": "VST", "dir": "up" }
  ],
  "noticias_nota": "Futuro del Nasdaq 100: Goodreturns da −117 puntos (−0,41 %) a las 10:52 IST (06:22 Madrid), sin un nivel legible; aktiencheck da −0,5 % hacia las 05:20 CET. No he encontrado la cotización en puntos del contrato de marzo.",
  "estructura": {
    "h4": "Alcista. Tras el giro de la semana pasada (≈ +8 % en tres días), el lunes se sumó una cuarta sesión al alza, más moderada. El contrato de marzo cotiza en la zona de 28.000–28.500 (precio exacto: —). El retroceso nocturno (−0,4 / −0,5 %) puede probar 28.000 y la zona de 27.800–27.838. Mientras aguante, la estructura sigue alcista.",
    "h1": "Retroceso nocturno de corto plazo. Soporte en 28.000 y 27.800; resistencia en 28.279–28.500. Máx./mín. nocturnos: —."
  },
  "fuerza": [
    { "n": "Cars.com (lun.)", "v": "≈ +32 %", "pct": 100, "dir": "up" },
    { "n": "Vistra (lun.)", "v": "≈ +6,7 %", "pct": 70, "dir": "up" },
    { "n": "Taiwán (hoy)", "v": "≈ +3 %", "pct": 31, "dir": "up" },
    { "n": "Alphabet (lun.)", "v": "+2,6 %", "pct": 27, "dir": "up" },
    { "n": "Hang Seng Tech (hoy)", "v": "+2,4 %", "pct": 25, "dir": "up" },
    { "n": "META (lun., mediodía)", "v": "≈ +2,3 %", "pct": 24, "dir": "up" },
    { "n": "Nikkei (hoy)", "v": "≈ +1,7 %", "pct": 18, "dir": "up" },
    { "n": "Nasdaq (lun.)", "v": "+0,52 %", "pct": 5, "dir": "up" },
    { "n": "Futuro NQ (noche)", "v": "−0,41 / −0,5 %", "pct": 5, "dir": "dn" },
    { "n": "Oro (lun.)", "v": "≈ −0,9 %", "pct": 9, "dir": "dn" },
    { "n": "Anthropic (lun.)", "v": "≈ −7 %", "pct": 73, "dir": "dn" }
  ],
  "fuerza_nota": "Lunes: Saxo, Goodreturns y Motley Fool (algunas cifras de mediodía). Asia: Saxo, sesión en curso.",
  "niveles": [
    { "n": "Resistencia 2 · nivel redondo", "v": "28.500", "tipo": "r" },
    { "n": "Resistencia 1 · extensión Proptraderz (contrato de dic.)", "v": "28.279", "tipo": "r" },
    { "n": "Precio premarket", "v": "— (−0,4 / −0,5 %)", "tipo": "precio" },
    { "n": "Soporte 1 · nivel redondo", "v": "28.000", "tipo": "s" },
    { "n": "Soporte 2 · máx. decreciente previo (contrato de dic.)", "v": "27.810–27.838", "tipo": "s" },
    { "n": "Soporte 3 · nivel redondo", "v": "27.500", "tipo": "s" }
  ],
  "niveles_nota": "No he encontrado la cotización en puntos ni niveles publicados del contrato de marzo (MNQH27). 28.000, 28.500 y 27.500 son niveles redondos; 28.279 y 27.810–27.838 son niveles de Proptraderz del contrato de diciembre, sin ajustar a la prima: solo orientativos. Compruébalos en tu gráfico. RSI: —.",
  "escenarios": {
    "principal": { "titulo": "Escenario principal · retroceso a 28.000 y defensa", "dir": "up", "texto": "El retroceso nocturno, por los rendimientos al alza, llega a 28.000 o a 27.800–27.838 y aguanta. La tendencia alcista de fin de año sigue en una semana de poco volumen, con el PCE de mañana como siguiente prueba.", "gatillo": "Gatillo: rechazo alcista en 27.800–28.000 con cierre de 30 min por encima tras la apertura (15:30)" },
    "alternativo": { "titulo": "Alternativo · los rendimientos pesan", "dir": "dn", "texto": "Si el 10 años sigue subiendo y la confianza del consumidor sorprende al alza, el precio pierde 27.800 y retrocede a 27.500 para corregir parte del rally.", "gatillo": "Gatillo: cierre de 30 min bajo 27.800" },
    "invalidacion": "Invalidación: cierre de 4H bajo 27.500 pondría en duda el giro alcista; cierre diario sobre 28.500 abre continuación."
  },
  "intermercado": [
    { "n": "Brent", "v": "≈ 90,6", "c": "WTI ≈ 82 (+1 %)", "dir": "up" },
    { "n": "Bono 10A EE. UU.", "v": "≈ 5,01–5,02 %", "c": "+4 pb · máximo de dos semanas", "dir": "up" },
    { "n": "Oro", "v": "≈ 3.619", "c": "−0,9 % ayer · estable hoy", "dir": "dn" },
    { "n": "USD/JPY", "v": "≈ 161,6", "c": "EUR/USD 1,0700 · DXY ≈ 106,1", "dir": "up" },
    { "n": "VIX", "v": "—", "c": "—", "dir": "" },
    { "n": "Bitcoin", "v": "—", "c": "—", "dir": "" }
  ],
  "globales": "Asia al alza: Taiwán ≈ +3 %, Nikkei ≈ +1,7 %, Straits Times +1,5 %, Hang Seng +0,9 % (Hang Seng Tech +2,4 %), Kospi con fuertes subidas (el futuro apuntaba a −0,5 % en la apertura). Stoxx 600 indicado en ≈ +0,3 %. Europa abre a las 09:00.",
  "agenda": [
    { "h": "15:30", "e": "Apertura de Wall Street", "imp": "medio" },
    { "h": "16:00", "e": "Confianza del consumidor del Conference Board (est. 101,5; anterior 103,3)", "imp": "medio" },
    { "h": "19:00", "e": "Subasta de bonos a 20 años", "imp": "bajo" },
    { "h": "23 dic", "e": "PCE de noviembre (est. subyacente +0,2 % mensual), PIB final del 3T, bienes duraderos, renta y gasto personal, ventas de viviendas nuevas", "imp": "alto" },
    { "h": "24 dic", "e": "Nochebuena: cierre anticipado de Wall Street (normalmente a las 13:00 ET / 19:00 Madrid)", "imp": "medio" },
    { "h": "25 dic", "e": "Navidad: mercado cerrado", "imp": "medio" }
  ],
  "resultados": "Hoy: Paychex (antes de la apertura) y KB Home (tras el cierre). No hay grandes del Nasdaq 100.",
  "pesados": [
    { "t": "NVDA", "v": "≈ +0,2 % (mediodía, 141,52)", "dir": "up" },
    { "t": "AAPL", "v": "> +1 %", "dir": "up" },
    { "t": "MSFT", "v": "> +1 % (≈ +2,1 % a mediodía)", "dir": "up" },
    { "t": "AMZN", "v": "≈ +1,4 % (mediodía)", "dir": "up" },
    { "t": "META", "v": "≈ +2,3 % (mediodía)", "dir": "up" },
    { "t": "GOOGL", "v": "+2,6 %", "dir": "up" },
    { "t": "TSLA", "v": "≈ +0,1 % (mediodía)", "dir": "" },
    { "t": "AVGO", "v": "≈ +2 %", "dir": "up" }
  ],
  "pesados_nota": "AAPL, MSFT, AVGO y GOOGL: cierres según Goodreturns y Saxo. El resto, cotizaciones de mediodía (Motley Fool, 11:36 ET), no de cierre. Premarket: —.",
  "analisis": {
    "swing": {
      "dir": "up",
      "marco": "Diario / 4H · días a semanas",
      "titulo": "Alcista: comprar retrocesos a 27.800–28.000",
      "texto": "Cuatro sesiones seguidas al alza confirman el giro. El retroceso nocturno por los rendimientos puede ofrecer la entrada en 27.800–28.000 que buscábamos. Riesgos: el 10 años sobre el 5 %, el PCE de mañana y la Fed de enero. Semana corta y de poco volumen: tamaño prudente.",
      "entrada": "27.800–28.000 (giro alcista en 4H)",
      "stop": "Cierre de 4H bajo 27.500",
      "objetivos": ["28.279", "28.500", "—"],
      "alternativa": "Alternativa bajista: cierre diario bajo 27.500 indicaría el agotamiento del rally (→ 27.000)."
    },
    "intradia": {
      "dir": "up",
      "marco": "15 min / 30 min · solo hoy",
      "titulo": "Comprar el retroceso a 28.000 / 27.800",
      "texto": "Gap bajista leve. Plan: esperar a que el precio llegue a 28.000 (o a 27.800–27.838) y comprar si hay rechazo alcista en 15 min. Ojo a la confianza del consumidor (16:00) y a la subasta a 20 años (19:00) por su efecto en los rendimientos.",
      "entrada": "28.000 o 27.800–27.838 (rechazo alcista en 15 min)",
      "stop": "27.930 (o 27.740)",
      "objetivos": ["28.150", "28.279", "28.400"],
      "alternativa": "Si el precio cierra 30 min bajo 27.800, cortos tácticos hacia 27.650 y 27.500."
    },
    "nota": "Análisis propio a partir de niveles redondos, niveles de Proptraderz del contrato de diciembre (orientativos) y la estructura de price action. No incluye tamaño de posición ni gestión de riesgo personal."
  },
  "aviso_horario": "Semana de Navidad: el jueves 24 de diciembre Wall Street cierra antes (normalmente a las 13:00 ET / 19:00 Madrid) y el viernes 25 está cerrado.",
  "fuentes": [
    { "n": "Saxo (cierres del lunes, Asia, bonos, divisas, Anthropic, Alphabet)", "url": "https://www.home.saxo/en-sg/content/articles/macro/asia-market-quick-take--22-december-2026-22122026" },
    { "n": "Goodreturns (futuros, cierres, pesados, agenda)", "url": "https://www.goodreturns.in/news/dow-jones-futures-rise-nasdaq-futures-slip-sp-500-despite-us-stock-market-rally-wall-street-outlook-1555733.html" },
    { "n": "aktiencheck (futuros y agenda de hoy)", "url": "https://aktiencheck.de/en/artikel/wallstreet-morning-briefing-22-12-2026" },
    { "n": "Motley Fool (mediodía del lunes, pesados)", "url": "https://www.fool.com/coverage/stock-market-today/2026/12/21/stock-market-midday-dec-21-markets-edge-higher-google-s-gemini-helium-lifts-alphabet/" },
    { "n": "Proptraderz (niveles del futuro NQ, contrato de dic.)", "url": "https://www.proptraderz.com/nq-daily-trade-plan-2026-11-26-27/" }
  ]
};
