/* Datos del panel. La tarea diaria reescribe SOLO este fichero. */
window.PANEL = {
  "fecha": "Martes 15 de diciembre de 2026",
  "actualizado": "08:08 (Madrid)",
  "contrato": "MNQH27",
  "contrato_nombre": "Micro E-mini Nasdaq-100 · marzo 2027 (MNQZ26 vence el viernes 18 dic)",
  "horas": [
    { "n": "IPP (precios de producción)", "v": "14:30" },
    { "n": "Apertura cash", "v": "15:30" },
    { "n": "Cierre", "v": "22:00" }
  ],
  "precio": {
    "premarket": "— (en puntos) · +0,5 %",
    "cambio": "+0,5 % (Reuters, sesión asiática)",
    "dir": "up",
    "cierre_ayer": "— (futuro)",
    "gap": "≈ +125 pts (estimado a partir del %)",
    "gap_mnq": "≈ +250 $ por contrato MNQ (estimado)"
  },
  "sesgo": {
    "dir": "dn",
    "titulo": "Bajista: rebote nocturno tras otra reversión a la baja",
    "confianza": 2,
    "texto": "Ayer el rebote inicial se evaporó: Nasdaq −1,18 % (23.308,75), Nasdaq 100 −1,37 % (QQQ), S&P 500 −1,15 % (6.984,58, por debajo de 7.000) y Dow −1,01 %. Pesaron la banca (JPMorgan −2,9 %, por el temor a ciberataques al sistema financiero) y la tecnología; Nvidia cayó ≈ 3,1 %. El VIX subió a 24,5 y el mercado da ≈ 85 % de probabilidad a otra subida de la Fed en enero. Oracle batió tras el cierre (ingresos de 22.090 M$, +38 %; nube +146 %) y sube entre un 1,4 % y un 4 % fuera de hora, pero su cartera contratada bajó. Esta madrugada el futuro del NQ sube un 0,5 % mientras Asia cae (Kospi −2,4 / −4,3 %). Hoy: fin del bloqueo de ≈ 303 M de acciones de Anthropic e IPP (14:30). La estructura sigue bajista: máximo decreciente bajo 26.351 y nuevo mínimo de cierre.",
    "condicion": "Bajista bajo 26.000–26.351; los rebotes a esa zona se venden. Pérdida de 25.800 → 25.500 y 25.027. Solo un cierre de 4H sobre 26.400 cambiaría el tono."
  },
  "ayer": {
    "titulo": "Qué pasó ayer · lunes 14 dic",
    "etiqueta": "Nasdaq −1,18 %",
    "dir": "dn",
    "resumen": "Reversión bajista tras una apertura al alza. Cierres:\n• Nasdaq: −1,18 % (23.308,75).\n• Nasdaq 100: −1,37 % (QQQ).\n• S&P 500: −1,15 % (6.984,58).\n• Dow: −1,01 % (48.499,55).\n• Russell 2000: −0,82 % (2.624,57).\nTecnología y banca, a la baja: JPMorgan −2,9 %, BofA y Wells Fargo ≈ −2 %, Micron −2,3 %, Alphabet −0,8 %, Nvidia ≈ −3,1 %. Bristol Myers −8,4 % por un ensayo fallido. Anthropic pasó de caer a subir un 1,3 % (123,21 $), tras varias coberturas de analistas con recomendación de compra. El VIX subió a 24,5, el 10 años bajó al 4,86 %, el oro cayó un 1,6 % y el bitcoin un 3,1 % (≈ 46.400). Futuro NQ: cierre —.",
    "indices": [
      { "n": "Nasdaq", "v": "−1,18 %", "dir": "dn" },
      { "n": "Nasdaq 100", "v": "−1,37 %", "dir": "dn" },
      { "n": "S&P 500", "v": "−1,15 %", "dir": "dn" },
      { "n": "Dow", "v": "−1,01 %", "dir": "dn" }
    ]
  },
  "noticias": [
    { "t": "Oracle bate en el 2T fiscal: ingresos de 22.090 M$ (+38 %), nube +146 %; la acción sube entre un 1,4 % y un 4 % fuera de hora, pero baja su cartera contratada", "v": "ORCL", "dir": "up" },
    { "t": "Hoy termina el bloqueo de Anthropic: hasta ≈ 303 M de acciones pueden venderse; entra en el Nasdaq 100 el día 21", "v": "ANT", "dir": "dn" },
    { "t": "La banca cae por el temor a ciberataques al sistema financiero: JPMorgan −2,9 %", "v": "JPM −2,9 %", "dir": "dn" },
    { "t": "≈ 85 % de probabilidad de otra subida de la Fed en enero; la curva 2-10 años, la más plana en dos años", "v": "Fed", "dir": "dn" },
    { "t": "IPP de noviembre hoy (14:30): se espera una caída mensual del 0,1–0,2 %; ventas minoristas mañana", "v": "IPP", "dir": "" },
    { "t": "Asia cae, con Corea a la cabeza: Kospi −2,4 / −4,3 % (Samsung −4,5 %), Taiwán −1,3 / −2,5 %, MSCI Asia sin Japón en mínimos de 3 semanas", "v": "Asia", "dir": "dn" }
  ],
  "noticias_nota": "Futuro del Nasdaq 100: +0,5 % según Reuters (Business Recorder), sin cotización en puntos ni hora exacta. AP solo dice que los futuros suben. No pude leer el artículo de Reuters en Investing.com: el servicio de lectura llegó a su límite de visitas a esa web. El gap en puntos es una estimación.",
  "estructura": {
    "h4": "Bajista. El rebote del viernes no pudo con 26.000–26.351 y el lunes se dio la vuelta con fuerza: nuevo máximo decreciente y cierre en mínimos. La secuencia bajista desde ≈ 27.700 sigue intacta. Los siguientes soportes son la zona de ≈ 25.800 (mínimo nocturno del 11 dic), 25.500 y el doble suelo de noviembre (≈ 25.000, contrato de diciembre). Comprueba los niveles de MNQH27 en tu gráfico.",
    "h1": "Rebote nocturno (+0,5 %) tras la reversión del lunes. Primera resistencia en 26.000; la clave sigue en 26.351–26.400. Máx./mín. nocturnos: —."
  },
  "fuerza": [
    { "n": "Oracle (fuera de hora)", "v": "+1,4 / +4 %", "pct": 30, "dir": "up" },
    { "n": "Anthropic (lun.)", "v": "+1,29 %", "pct": 13, "dir": "up" },
    { "n": "Futuro NQ (noche)", "v": "+0,5 %", "pct": 5, "dir": "up" },
    { "n": "Russell 2000 (lun.)", "v": "−0,82 %", "pct": 8, "dir": "dn" },
    { "n": "Nasdaq (lun.)", "v": "−1,18 %", "pct": 12, "dir": "dn" },
    { "n": "Nasdaq 100 (lun.)", "v": "−1,37 %", "pct": 14, "dir": "dn" },
    { "n": "Micron (lun.)", "v": "−2,26 %", "pct": 23, "dir": "dn" },
    { "n": "JPMorgan (lun.)", "v": "−2,91 %", "pct": 29, "dir": "dn" },
    { "n": "Nvidia (lun.)", "v": "≈ −3,1 %", "pct": 31, "dir": "dn" },
    { "n": "Kospi (hoy)", "v": "−2,4 / −4,3 %", "pct": 43, "dir": "dn" },
    { "n": "Bristol Myers (lun.)", "v": "−8,4 %", "pct": 84, "dir": "dn" }
  ],
  "fuerza_nota": "Lunes: StockTitan y Vista Global. Asia y futuro: Reuters (Business Recorder) y AP; el Kospi varía según la hora.",
  "niveles": [
    { "n": "Resistencia 2 · Proptraderz (contrato de dic.)", "v": "26.351–26.400", "tipo": "r" },
    { "n": "Resistencia 1 · nivel psicológico", "v": "26.000", "tipo": "r" },
    { "n": "Precio premarket", "v": "— (+0,5 %)", "tipo": "precio" },
    { "n": "Soporte 1 · mínimo nocturno del 11 dic (aprox.)", "v": "≈ 25.800–25.858", "tipo": "s" },
    { "n": "Soporte 2 · nivel psicológico", "v": "25.500", "tipo": "s" },
    { "n": "Soporte 3 · doble suelo de noviembre (contrato de dic.)", "v": "24.976–25.027", "tipo": "s" }
  ],
  "niveles_nota": "No he encontrado la cotización en puntos ni niveles publicados del contrato de marzo (MNQH27), que cotiza con prima sobre diciembre: compruébalos en tu gráfico. Niveles con nombre: Proptraderz y Orderflowfutures (diciembre); el resto son niveles redondos. RSI: —.",
  "escenarios": {
    "principal": { "titulo": "Escenario principal · rebote vendido y nuevo mínimo", "dir": "dn", "texto": "El rebote nocturno se agota antes de 26.000–26.351. La oferta de acciones de Anthropic y la presión sobre chips y banca devuelven el precio a 25.800 y, con un IPP caliente, a 25.500.", "gatillo": "Gatillo: rechazo en 26.000–26.351 o cierre de 30 min bajo 25.800 tras la apertura cash (15:30)" },
    "alternativo": { "titulo": "Alternativo · IPP suave y rebote", "dir": "up", "texto": "Un IPP por debajo de lo esperado y Oracle tirando de la IA extienden el rebote: el precio supera 26.400 y llega a 26.638–26.765.", "gatillo": "Gatillo: cierre de 30 min sobre 26.400" },
    "invalidacion": "Invalidación: cierre de 4H sobre 26.765 anula el sesgo bajista; cierre diario bajo 25.500 abre el doble suelo 24.976–25.027."
  },
  "intermercado": [
    { "n": "Brent", "v": "≈ 84,85", "c": "+0,1 % · WTI ≈ 77,7", "dir": "" },
    { "n": "Bono 10A EE. UU.", "v": "≈ 4,85 %", "c": "2A 4,73 % (5 días de caída)", "dir": "dn" },
    { "n": "Oro", "v": "≈ 3.682", "c": "−1,6 % ayer · plano hoy", "dir": "dn" },
    { "n": "USD/JPY", "v": "≈ 161,8–161,9", "c": "mínimo del yen en 4 meses · EUR/USD 1,0737", "dir": "up" },
    { "n": "VIX", "v": "24,5", "c": "+5,4 % ayer", "dir": "up" },
    { "n": "Bitcoin", "v": "≈ 46.400", "c": "−3,1 % ayer", "dir": "dn" }
  ],
  "globales": "Asia a la baja, con el MSCI Asia sin Japón en mínimos de 3 semanas (−1,4 %): Kospi −2,4 / −4,3 % (Samsung −4,5 %, SK Hynix −2,4 %), Taiwán −1,3 / −2,5 %, Nikkei −0,8 / −1,1 %, Hang Seng −1,2 %, ASX −0,3 %, Shanghái −0,2 %. Esta semana se esperan subidas del ECB, BoE y BoJ. EE. UU. y Vietnam firman un acuerdo comercial; el G20 se reúne cerca de Miami. Europa abre a las 09:00.",
  "agenda": [
    { "h": "14:30", "e": "IPP de noviembre (se espera −0,1 / −0,2 % mensual)", "imp": "alto" },
    { "h": "15:30", "e": "Apertura de Wall Street", "imp": "medio" },
    { "h": "Hoy", "e": "Fin del bloqueo de Anthropic (≈ 303 M de acciones)", "imp": "alto" },
    { "h": "16 dic", "e": "Ventas minoristas de EE. UU. (14:30)", "imp": "alto" },
    { "h": "17 dic", "e": "ECB y BoE (se esperan +25 pb); Micron, Accenture y Nike presentan", "imp": "alto" },
    { "h": "18 dic", "e": "BoJ (se espera +25 pb); cuádruple hora bruja y vencimiento de MNQZ26", "imp": "alto" },
    { "h": "21 dic", "e": "Anthropic entra en el Nasdaq 100", "imp": "medio" }
  ],
  "resultados": "Ayer tras el cierre: Oracle (ingresos de 22.090 M$, +38 %; BPA ajustado 2,04 $; ambos por encima de lo esperado; entre +1,4 % y +4 % fuera de hora según la fuente). Hoy: no he encontrado resultados relevantes del Nasdaq 100 confirmados. Jueves: Micron.",
  "pesados": [
    { "t": "NVDA", "v": "≈ −3,1 % (lun.)", "dir": "dn" },
    { "t": "AAPL", "v": "a la baja (sin %)", "dir": "dn" },
    { "t": "MSFT", "v": "—", "dir": "" },
    { "t": "AMZN", "v": "—", "dir": "" },
    { "t": "META", "v": "a la baja (sin %)", "dir": "dn" },
    { "t": "GOOGL", "v": "−0,84 % (265,59)", "dir": "dn" },
    { "t": "TSLA", "v": "al alza en parte de la sesión (sin %)", "dir": "" },
    { "t": "AVGO", "v": "—", "dir": "" }
  ],
  "pesados_nota": "Nvidia: Reuters. Alphabet y el resto: Vista Global (no da % de todos). Premarket: —.",
  "analisis": {
    "swing": {
      "dir": "dn",
      "marco": "Diario / 4H · días a semanas",
      "titulo": "Bajista: vender rebotes a 26.000–26.351",
      "texto": "La reversión del lunes confirma otro máximo decreciente y un nuevo mínimo de cierre. Mientras el precio no recupere 26.400, los rebotes se venden. Semana de riesgo: Anthropic hoy, ventas minoristas mañana, tres bancos centrales, Micron y la cuádruple hora bruja. Si llevas cortos, mantén el stop en 26.400 y apunta a 25.500–25.027. Recalcula los niveles en MNQH27.",
      "entrada": "26.000–26.351 (rechazo en 4H)",
      "stop": "Cierre de 4H sobre 26.400",
      "objetivos": ["25.800", "25.500", "25.027"],
      "alternativa": "Alternativa alcista: cierre diario sobre 26.765 anularía el escenario bajista y abriría 27.000–27.137."
    },
    "intradia": {
      "dir": "dn",
      "marco": "15 min / 30 min · solo hoy",
      "titulo": "IPP a las 14:30: vender el rebote en 26.000",
      "texto": "Gap alcista moderado. Plan: no operar antes del IPP (14:30). Después, vender un rebote a 26.000–26.351 con rechazo en 15 min, o la ruptura de 25.800 con cierre de 30 min. Atención a los titulares de Anthropic, que hoy puede vender acciones.",
      "entrada": "26.000–26.351 (rechazo) o ruptura de 25.800",
      "stop": "26.420 (o 25.880 si se entra en la ruptura)",
      "objetivos": ["25.900", "25.800", "25.600"],
      "alternativa": "Si el precio cierra 30 min sobre 26.400, largos tácticos hacia 26.638."
    },
    "nota": "Análisis propio a partir de los niveles publicados (Proptraderz, Orderflowfutures), niveles redondos y la estructura de price action. No incluye tamaño de posición ni gestión de riesgo personal."
  },
  "aviso_horario": "Rollover: la referencia es MNQH27 (marzo 2027). MNQZ26 vence el viernes 18 de diciembre (cuádruple hora bruja). El contrato de marzo cotiza con prima: ajusta los niveles.",
  "fuentes": [
    { "n": "StockTitan (cierre del lunes, Oracle y agenda)", "url": "https://www.stocktitan.net/articles/stock-market-today-live-december-14-2026" },
    { "n": "Vista Global (cierre del lunes, VIX, materias primas, Anthropic)", "url": "https://vistapglobal.com/stocks-reverse-hard-as-tech-and-banks-drag-with-oracle-earnings-and-the-fed-rate-path-in-focus-daily-market-summary-for-monday-december-14-2026-amc-ant-eprx-googl-meta-modd-mu-orcl-ser/" },
    { "n": "Reuters vía Business Recorder (futuros, Asia, bonos y divisas)", "url": "https://www.brecorder.com/news/40453692/asia-stocks-near-3-week-low-as-oracle-offers-little-relief-to-ai-worries" },
    { "n": "AP (Asia, Oracle, petróleo y agenda)", "url": "https://www.wsls.com/business/2026/12/15/asian-stocks-drop-after-wall-street-ends-lower-in-a-shaky-day-of-trading/" },
    { "n": "Proptraderz (niveles del futuro NQ)", "url": "https://www.proptraderz.com/nq-daily-trade-plan-2026-11-26-27/" }
  ]
};
