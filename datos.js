/* Datos del panel. La tarea diaria reescribe SOLO este fichero. */
window.PANEL = {
  "fecha": "Lunes 21 de diciembre de 2026",
  "actualizado": "08:08 (Madrid)",
  "contrato": "MNQH27",
  "contrato_nombre": "Micro E-mini Nasdaq-100 · marzo 2027",
  "horas": [
    { "n": "Apertura cash", "v": "15:30" },
    { "n": "Cierre", "v": "22:00" },
    { "n": "PCE (miércoles)", "v": "—" }
  ],
  "precio": {
    "premarket": "≈ 28.176 (primeras horas de Asia)",
    "cambio": "≈ +56 · +0,2 %",
    "dir": "up",
    "cierre_ayer": "≈ 28.120 (viernes, futuro de marzo, estimado)",
    "gap": "≈ +56 pts (plano)",
    "gap_mnq": "≈ +112 $ por contrato MNQ"
  },
  "sesgo": {
    "dir": "up",
    "titulo": "Alcista: tres días de rally y entrada de Anthropic en el Nasdaq 100",
    "confianza": 2,
    "texto": "El viernes, con la cuádruple hora bruja, se completó la mejor racha de 3 días del S&P 500 desde abril de 2025: S&P +1,5 % (≈ 7.301; a un 6,6 % del récord), Nasdaq +1,9 % (+5,5 % en la semana), Nasdaq 100 ≈ +1,5 % y Dow +1,2 %. Micron cayó un 6,2 % por su previsión. Anthropic subió un 13 % fuera de hora antes de entrar hoy en el Nasdaq 100. El futuro del NQ de marzo cotiza ≈ 28.176 (+0,2 %) y Asia sube (Taiwán +2,9 %, Kospi +1,8 %, Nikkei +1,3 %). La estructura diaria ha girado al alza: tras superar 27.000–27.524 (niveles de diciembre), el contrato de marzo está en máximos de varias semanas. Riesgos: el Senado aprobó limitar la exportación de chips de IA a China; el miércoles salen el PCE y el PIB; el 10 años está en el 4,98 % y el yen en 161,8. Semana corta: el jueves 24 cierre anticipado y el viernes 25 cerrado.",
    "condicion": "Alcista mientras aguante 28.000 (nivel redondo y zona de cierre del viernes). Pérdida de 28.000 → 27.800 y 27.500. Superar 28.279 → 28.500."
  },
  "ayer": {
    "titulo": "Qué pasó el viernes · 18 dic",
    "etiqueta": "Nasdaq +1,9 %",
    "dir": "up",
    "resumen": "Tercer día de rally, con la cuádruple hora bruja. Cierres:\n• S&P 500: +1,5 % (≈ 7.301; mejor racha de 3 días desde abril de 2025).\n• Nasdaq: +1,92 % (+5,5 % en la semana).\n• Nasdaq 100: ≈ +1,5 % (QQQ +1,57 %).\n• Dow: +1,2 %.\n• Russell 2000: —.\nMicron −6,2 % (806,37 $) por su previsión del 2T fiscal (68.000 M$ ± 1.500 M$) pese a ingresos récord de 63.610 M$. Nike −6,65 %. BlackBerry +8,6 % y Carnival +6,5 %. Michigan revisada al alza (56,4) y expectativas de inflación a 1 año en el 3,5 %. Anthropic subió un 13 % fuera de hora antes de entrar en el Nasdaq 100. El 10 años cerró en el 4,975 %, el oro cayó ≈ 1 % y el dólar sumó su octava semana al alza.",
    "indices": [
      { "n": "Nasdaq", "v": "+1,92 %", "dir": "up" },
      { "n": "Nasdaq 100", "v": "≈ +1,5 %", "dir": "up" },
      { "n": "S&P 500", "v": "+1,5 %", "dir": "up" },
      { "n": "Dow", "v": "+1,2 %", "dir": "up" }
    ]
  },
  "noticias": [
    { "t": "Anthropic entra hoy en el Nasdaq 100 con la reconstitución anual; subió un 13 % fuera de hora el viernes", "v": "ANT +13 %", "dir": "up" },
    { "t": "El S&P 500 encadena su mejor racha de 3 días desde abril de 2025; el Nasdaq sube un 5,5 % en la semana", "v": "rally", "dir": "up" },
    { "t": "El Senado aprueba limitar las exportaciones de chips de IA a China (pasa a la Cámara); Comercio veta a la filial indonesia de Megaspeed para comprar chips de Nvidia", "v": "NVDA", "dir": "dn" },
    { "t": "Micron cae un 6,2 % por una previsión del 2T fiscal menor que algunas estimaciones", "v": "MU −6,2 %", "dir": "dn" },
    { "t": "El miércoles: PCE de noviembre (est. subyacente +0,2 % mensual, 3,3 % interanual), PIB final del 3T y pedidos de bienes duraderos", "v": "PCE", "dir": "" },
    { "t": "Semana corta: el jueves 24 cierre anticipado y el viernes 25 mercado cerrado por Navidad", "v": "festivos", "dir": "" }
  ],
  "noticias_nota": "Futuro del Nasdaq 100 de marzo: Saxo da 28.176 (+0,2 %) en las primeras horas de Asia; AP dice que los futuros están casi planos. El cierre del viernes es una estimación a partir de esa cotización.",
  "estructura": {
    "h4": "Alcista. Tres sesiones de fuerte subida (≈ +8 % en el Nasdaq 100) rompieron la secuencia bajista de diciembre y llevaron al contrato de marzo a ≈ 28.100–28.200. Con el cambio de contrato, los niveles de diciembre ya no sirven directamente: el de marzo cotiza con prima. Referencias: niveles redondos 28.000 y 28.500 y la extensión 28.279 de Proptraderz (contrato de diciembre). Tras subidas tan verticales, es probable una consolidación o un retroceso a 27.800–28.000.",
    "h1": "Lateral alcista en máximos, con pocas variaciones nocturnas (+0,2 %). Soporte inmediato en 28.000; resistencia en 28.279–28.500. Máx./mín. nocturnos: —."
  },
  "fuerza": [
    { "n": "Anthropic (fuera de hora, vie.)", "v": "+13 %", "pct": 100, "dir": "up" },
    { "n": "BlackBerry (vie.)", "v": "+8,63 %", "pct": 66, "dir": "up" },
    { "n": "Carnival (vie.)", "v": "+6,51 %", "pct": 50, "dir": "up" },
    { "n": "Taiwán (hoy)", "v": "+2,9 %", "pct": 22, "dir": "up" },
    { "n": "Nasdaq (vie.)", "v": "+1,92 %", "pct": 15, "dir": "up" },
    { "n": "Kospi (hoy)", "v": "+1,8 %", "pct": 14, "dir": "up" },
    { "n": "Nikkei (hoy)", "v": "+1,3 %", "pct": 10, "dir": "up" },
    { "n": "Futuro NQ (Asia)", "v": "+0,2 %", "pct": 2, "dir": "up" },
    { "n": "Sensex (hoy)", "v": "−0,4 %", "pct": 3, "dir": "dn" },
    { "n": "Micron (vie.)", "v": "−6,22 %", "pct": 48, "dir": "dn" },
    { "n": "Nike (vie.)", "v": "−6,65 %", "pct": 51, "dir": "dn" }
  ],
  "fuerza_nota": "Viernes: StockTitan y AP. Asia: AP y Saxo, sesión en curso.",
  "niveles": [
    { "n": "Resistencia 2 · nivel redondo", "v": "28.500", "tipo": "r" },
    { "n": "Resistencia 1 · extensión Proptraderz (contrato de dic.)", "v": "28.279", "tipo": "r" },
    { "n": "Precio premarket (Asia)", "v": "≈ 28.176", "tipo": "precio" },
    { "n": "Cierre del viernes (estimado)", "v": "≈ 28.120", "tipo": "ref" },
    { "n": "Soporte 1 · nivel redondo", "v": "28.000", "tipo": "s" },
    { "n": "Soporte 2 · máx. decreciente previo (contrato de dic.)", "v": "27.810–27.838", "tipo": "s" },
    { "n": "Soporte 3 · nivel redondo", "v": "27.500", "tipo": "s" }
  ],
  "niveles_nota": "No he encontrado niveles publicados del contrato de marzo (MNQH27). 28.000, 28.500 y 27.500 son niveles redondos; 28.279 y 27.810–27.838 son niveles de Proptraderz del contrato de diciembre, sin ajustar a la prima de marzo: úsalos solo como orientación y compruébalos en tu gráfico. RSI: —.",
  "escenarios": {
    "principal": { "titulo": "Escenario principal · consolidación sobre 28.000", "dir": "up", "texto": "Tras tres días verticales, el precio consolida entre 28.000 y 28.500 en una semana corta, con poco volumen. La entrada de Anthropic en el índice y el tono de fin de año sostienen el sesgo alcista hasta el PCE del miércoles.", "gatillo": "Gatillo: rechazo alcista en 28.000 o cierre de 30 min sobre 28.279" },
    "alternativo": { "titulo": "Alternativo · recogida de beneficios", "dir": "dn", "texto": "Las restricciones a la exportación de chips y la debilidad de Micron provocan una toma de beneficios: el precio pierde 28.000 y retrocede a 27.800 y 27.500.", "gatillo": "Gatillo: cierre de 30 min bajo 28.000" },
    "invalidacion": "Invalidación: cierre de 4H bajo 27.500 pondría en duda el giro alcista; cierre diario sobre 28.500 abre continuación."
  },
  "intermercado": [
    { "n": "Brent", "v": "≈ 90,5", "c": "+0,6 % hoy (ataques a petroleros en Oriente Medio) · WTI ≈ 81,2", "dir": "up" },
    { "n": "Bono 10A EE. UU.", "v": "≈ 4,975 %", "c": "2A 4,815 % · 30A 5,37 %", "dir": "" },
    { "n": "Oro", "v": "≈ 3.650", "c": "−1 % el viernes", "dir": "dn" },
    { "n": "USD/JPY", "v": "≈ 161,7", "c": "EUR/USD 1,0683 · dólar, 8.ª semana al alza", "dir": "up" },
    { "n": "VIX", "v": "—", "c": "—", "dir": "" },
    { "n": "Bitcoin", "v": "—", "c": "—", "dir": "" }
  ],
  "globales": "Asia al alza con los chips: Taiwán +2,9 %, Kospi +1,8 % (5.240), Nikkei +1,3 % (61.276), Hang Seng +0,9 %, ASX +0,9 %, Shanghái +0,4 %; Sensex −0,4 %. Europa cerró el viernes al alza (Euro Stoxx 50 +1,15 %). Hoy, confianza del consumidor de la eurozona. Europa abre a las 09:00.",
  "agenda": [
    { "h": "Antes de las 15:30", "e": "Entra en vigor la reconstitución del Nasdaq 100: entra Anthropic", "imp": "medio" },
    { "h": "15:30", "e": "Apertura de Wall Street", "imp": "medio" },
    { "h": "22 dic", "e": "Índice de la Fed de Richmond", "imp": "bajo" },
    { "h": "23 dic", "e": "PCE de noviembre, PIB final del 3T, bienes duraderos y ventas de viviendas nuevas (horas: —)", "imp": "alto" },
    { "h": "24 dic", "e": "Nochebuena: cierre anticipado en Wall Street", "imp": "medio" },
    { "h": "25 dic", "e": "Navidad: mercado cerrado", "imp": "medio" }
  ],
  "resultados": "Hoy: no he encontrado resultados relevantes del Nasdaq 100 confirmados. El viernes, Micron (−6,2 %) y Nike (−6,65 %) reaccionaron a sus resultados del jueves.",
  "pesados": [
    { "t": "NVDA", "v": "—", "dir": "" },
    { "t": "AAPL", "v": "—", "dir": "" },
    { "t": "MSFT", "v": "—", "dir": "" },
    { "t": "AMZN", "v": "—", "dir": "" },
    { "t": "META", "v": "—", "dir": "" },
    { "t": "GOOGL", "v": "—", "dir": "" },
    { "t": "TSLA", "v": "—", "dir": "" },
    { "t": "AVGO", "v": "—", "dir": "" }
  ],
  "pesados_nota": "No he encontrado las variaciones del viernes de los pesos pesados en las fuentes que he podido leer (algunas dieron error). Premarket: —.",
  "analisis": {
    "swing": {
      "dir": "up",
      "marco": "Diario / 4H · días a semanas",
      "titulo": "Alcista: comprar retrocesos a 27.800–28.000",
      "texto": "El giro alcista de la semana pasada (≈ +8 % en tres días) cambió la estructura diaria. No conviene perseguir el precio tras una subida tan vertical: mejor esperar a un retroceso a 27.800–28.000 en el contrato de marzo. Semana corta y de poco volumen; el riesgo principal es el PCE del miércoles.",
      "entrada": "27.800–28.000 (giro alcista en 4H)",
      "stop": "Cierre de 4H bajo 27.500",
      "objetivos": ["28.279", "28.500", "—"],
      "alternativa": "Alternativa bajista: cierre diario bajo 27.500 indicaría que el rally se agota (→ 27.000)."
    },
    "intradia": {
      "dir": "up",
      "marco": "15 min / 30 min · solo hoy",
      "titulo": "Comprar el retroceso a 28.000",
      "texto": "Apertura casi plana tras tres días de subida. Plan: comprar si el precio retrocede a 28.000 y muestra rechazo alcista en 15 min. La entrada de Anthropic en el índice puede generar flujos y volatilidad en la apertura (15:30). Volumen de vacaciones: tamaño reducido.",
      "entrada": "28.000 (rechazo alcista en 15 min)",
      "stop": "27.930",
      "objetivos": ["28.176", "28.279", "28.400"],
      "alternativa": "Si el precio cierra 30 min bajo 28.000, cortos tácticos hacia 27.838 y 27.800."
    },
    "nota": "Análisis propio a partir de niveles redondos, niveles de Proptraderz del contrato de diciembre (orientativos) y la estructura de price action. No incluye tamaño de posición ni gestión de riesgo personal."
  },
  "aviso_horario": "Semana de Navidad: el jueves 24 de diciembre Wall Street cierra antes (sesión reducida) y el viernes 25 está cerrado.",
  "fuentes": [
    { "n": "StockTitan (cierre del viernes, Micron, movimientos)", "url": "https://stocktitan.net/articles/stock-market-today-live-december-18-2026" },
    { "n": "Saxo (futuro del NQ de marzo, bonos, divisas, materias primas, noticias)", "url": "https://www.home.saxo/en-sg/content/articles/macro/asia-market-quick-take-21-december-2026-21122026" },
    { "n": "AP (Asia, cierres, petróleo, divisas)", "url": "https://www.clickondetroit.com/business/2026/12/21/asian-shares-advance-after-us-stocks-rally-to-their-best-3-day-stretch-since-two-aprils-ago/" },
    { "n": "Newsquawk (agenda de la semana y PCE)", "url": "https://www.newsquawk.com/headlines/week-in-focus--21st-24th-december-2026-highlights-include-us-pce-chinese-lpr-tokyo-cpi-minutes-from-rba-and-boc" },
    { "n": "Proptraderz (niveles del futuro NQ, contrato de dic.)", "url": "https://www.proptraderz.com/nq-daily-trade-plan-2026-11-26-27/" }
  ]
};
