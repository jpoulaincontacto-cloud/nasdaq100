/* Datos del panel. La tarea diaria reescribe SOLO este fichero. */
window.PANEL = {
  "fecha": "Lunes 30 de noviembre de 2026",
  "actualizado": "08:10 (Madrid)",
  "contrato": "MNQZ26",
  "contrato_nombre": "Micro E-mini Nasdaq-100 · dic. 2026 (último día de negociación: 18 dic; rollover a MNQH27 unos días antes)",
  "horas": [
    { "n": "Apertura cash", "v": "15:30" },
    { "n": "PMI de Chicago", "v": "15:45" },
    { "n": "Cierre", "v": "22:00" }
  ],
  "precio": {
    "premarket": "—",
    "cambio": "≈ +1,2 % (SquawkNews, 07:15 Madrid)",
    "dir": "up",
    "cierre_ayer": "— (futuro) · Nasdaq 100 cash 26.726,39 (viernes)",
    "gap": "≈ +1,2 % (≈ +320 pts estimados, alcista)",
    "gap_mnq": "≈ +640 $ por contrato MNQ (estimado)"
  },
  "sesgo": {
    "dir": "up",
    "titulo": "Alcista de corto plazo",
    "confianza": 3,
    "texto": "El rebote sigue: el viernes el Nasdaq 100 subió un 2,61 % (26.726) en la sesión corta, con los 11 sectores al alza, SOX +4,7 % y Anthropic de vuelta sobre su precio de salida (91,88 $, +11 %). El S&P 500 tuvo su mejor semana desde abril de 2025 (+5,6 %) y el VIX bajó a 23,8. Esta madrugada el futuro NQ sube ≈ 1–1,3 % y Asia acompaña con fuerza (Kospi +4,8 %, Taiex +4,1 %, Nikkei +2,2 % hasta 60.000). En contra: la subida de la Fed del 9 de diciembre está prácticamente descontada (CME 97 %), el 10 años volvió al 4,94 % y el viernes llega el empleo de noviembre. El precio entra en la zona 27.000–27.137, que marca el último máximo decreciente: superarla sería el primer giro alcista de verdad.",
    "condicion": "Alcista mientras aguante 26.638–26.710. Cierre diario sobre 27.137 → giro alcista de fondo (27.394–27.430 y 27.838); pérdida de 26.638 → 26.351–26.400."
  },
  "ayer": {
    "titulo": "Qué pasó el viernes · 27 nov (sesión corta)",
    "etiqueta": "Nasdaq +2,31 %",
    "dir": "up",
    "resumen": "Rebote generalizado en la sesión de Black Friday (cierre a las 19:00): los 11 sectores subieron y el S&P 500 cerró su mejor semana desde abril de 2025 (+5,6 %). Nasdaq 100 +2,61 % (26.726,39), Nasdaq +2,31 % (24.129,50), S&P 500 +1,60 % (7.297,49), Dow +1,18 % (50.774,94) y Russell 2000 +1,71 % (2.750,30). Lideraron tecnología (+2,80 %), consumo discrecional (+2,11 %) y comunicaciones (+1,99 %). SOX +4,69 %, Sandisk +15,96 %, Tesla +5,22 % (400 $), Amazon +3,96 %, Broadcom +3,82 %, Meta +3,13 %, Nvidia +0,80 %, Microsoft +0,60 %; Anthropic +10,98 % (91,88 $). Bonos vendidos: 10 años 4,94 % (+9 pb), 2 años 4,69 % (+8 pb). Oro +3,75 % (3.668,50 $), plata +9,1 %, Brent 95,44 $, VIX 23,81 (−15,8 %), índice del dólar 104,04, bitcoin ≈ 59.750. Futuro NQ: cierre y máx./mín.: —.",
    "indices": [
      { "n": "Nasdaq", "v": "+2,31 %", "dir": "up" },
      { "n": "S&P 500", "v": "+1,60 %", "dir": "up" },
      { "n": "Dow", "v": "+1,18 %", "dir": "up" },
      { "n": "Russell 2000", "v": "+1,71 %", "dir": "up" }
    ]
  },
  "noticias": [
    { "t": "El S&P 500 cierra su mejor semana desde abril de 2025 (+5,6 %) y el VIX baja a 23,8", "v": "+5,6 %", "dir": "up" },
    { "t": "Rebote de memoria, almacenamiento y óptica: Sandisk +16 %, SOX +4,7 %; Anthropic vuelve sobre su precio de salida", "v": "ANT +10,98 %", "dir": "up" },
    { "t": "Asia sigue el rebote de la IA: Kospi +4,8 %, Taiex +4,1 %, el Nikkei toca 60.000", "v": "Kospi +4,8 %", "dir": "up" },
    { "t": "La subida de la Fed del 9 de diciembre, prácticamente descontada (CME 97,4 %)", "v": "97 %", "dir": "dn" },
    { "t": "Ataques a petroleros cerca de Ormuz y a la refinería saudí de Jazan mantienen alerta al crudo", "v": "Brent ≈ 92 $ (feb.)", "dir": "dn" },
    { "t": "Semana de empleo: ISM manufacturero (martes), ADP (miércoles), ISM de servicios (jueves) y nóminas (viernes)", "v": "4 dic", "dir": "" }
  ],
  "noticias_nota": "Futuro NQ: SquawkNews (+1,20 % a las 07:15 Madrid; entre +0,64 % y +1,30 % durante la noche) y ChainCatcher (+1 %). No he encontrado el nivel exacto del futuro: el gap en puntos es una estimación. Cierres del viernes: Capp Notes (resumen asistido por IA). Asia: NordFX (≈ 06:35 Madrid).",
  "estructura": {
    "h4": "Giro alcista en marcha. Tras el doble suelo en 24.976,5–25.027,5 (20 y 25 nov), el precio ha superado la zona 26.351–26.400 y el viernes cerró cerca de 26.726. Esta madrugada se acerca a 27.000–27.137, el último máximo decreciente de la secuencia bajista desde el récord (31.616,5). Un cierre diario por encima de 27.137 sería el primer máximo creciente en diario y confirmaría el giro; un rechazo ahí mantendría la tendencia de fondo bajista.",
    "h1": "Alcista: máximos y mínimos crecientes desde 25.027,5 y gap nocturno al alza. El precio está entre las resistencias de Proptraderz 26.826–26.965 y la zona 27.000–27.137. Un retroceso que respete 26.638–26.710 sería de compra; perderlo abriría 26.500–26.514 y 26.351–26.400. Máx./mín. nocturnos: —."
  },
  "fuerza": [
    { "n": "Sandisk (vie.)", "v": "+15,96 %", "pct": 100, "dir": "up" },
    { "n": "Anthropic (vie.)", "v": "+10,98 %", "pct": 69, "dir": "up" },
    { "n": "Tesla (vie.)", "v": "+5,22 %", "pct": 33, "dir": "up" },
    { "n": "Kospi (hoy)", "v": "+4,8 %", "pct": 30, "dir": "up" },
    { "n": "SOX (vie.)", "v": "+4,69 %", "pct": 29, "dir": "up" },
    { "n": "Taiex (hoy)", "v": "+4,1 %", "pct": 26, "dir": "up" },
    { "n": "Tecnología (vie.)", "v": "+2,80 %", "pct": 18, "dir": "up" },
    { "n": "Nasdaq 100 (vie.)", "v": "+2,61 %", "pct": 16, "dir": "up" },
    { "n": "Futuro NQ (noche)", "v": "≈ +1,2 %", "pct": 8, "dir": "up" },
    { "n": "Utilities y salud (vie.)", "v": "+0,28 %", "pct": 2, "dir": "up" }
  ],
  "fuerza_nota": "Sectores, índices y valores del viernes: Capp Notes; Asia, hoy (NordFX); futuro NQ: SquawkNews. El viernes subieron los 11 sectores.",
  "niveles": [
    { "n": "Resistencia 4 · máx. decreciente previo (Proptraderz)", "v": "27.810–27.838", "tipo": "r" },
    { "n": "Resistencia 3 · Proptraderz", "v": "27.394–27.430", "tipo": "r" },
    { "n": "Resistencia 2 · giro alcista diario (Proptraderz)", "v": "27.085–27.137", "tipo": "r" },
    { "n": "Resistencia 1 · último máx. decreciente", "v": "27.000–27.036", "tipo": "r" },
    { "n": "Cierre Nasdaq 100 cash (viernes)", "v": "26.726,39", "tipo": "precio" },
    { "n": "Soporte 1 · Proptraderz", "v": "26.638–26.710", "tipo": "s" },
    { "n": "Soporte 2 · Proptraderz", "v": "26.500–26.514", "tipo": "s" },
    { "n": "Soporte 3 · antigua resistencia clave", "v": "26.351–26.400", "tipo": "s" },
    { "n": "Soporte 4 · pivote alcista del 26 nov", "v": "26.146–26.170", "tipo": "s" },
    { "n": "Soporte 5 · doble suelo", "v": "24.976,5–25.027,5", "tipo": "s" }
  ],
  "niveles_nota": "Niveles del futuro NQ (diciembre): Proptraderz (plan del 26–27 nov). No he encontrado niveles nuevos publicados hoy ni el nivel exacto del futuro: la referencia de precio es el cierre cash del Nasdaq 100. RSI: —.",
  "escenarios": {
    "principal": { "titulo": "Escenario principal · ataque a la zona de giro 27.000–27.137", "dir": "up", "texto": "El impulso del viernes y de Asia lleva al precio a probar 27.000–27.137. Si cierra el día por encima, se confirma el giro alcista y se abre 27.394–27.430. Hoy solo hay datos menores (PMI de Chicago, 15:45).", "gatillo": "Gatillo: cierre de 30 min sobre 27.137 con retesteo que aguante, tras la apertura cash (15:30)" },
    "alternativo": { "titulo": "Alternativo · rechazo en el máximo decreciente", "dir": "dn", "texto": "La zona 27.000–27.137 frena el rebote (como el 16 y 19 nov) y el precio retrocede hacia 26.638–26.710 y 26.500 antes del empleo del viernes.", "gatillo": "Gatillo: rechazo en 27.000–27.137 y cierre de 30 min bajo 26.900" },
    "invalidacion": "Invalidación: cierre de 4H bajo 26.351 anula el giro alcista (→ 26.146 y 25.905); cierre diario sobre 27.137 lo confirma (→ 27.430 y 27.838)."
  },
  "intermercado": [
    { "n": "Brent", "v": "≈ 91,9 (feb.)", "c": "+1,2 % hoy · ene. 95,44 el viernes · WTI +1,3 %", "dir": "up" },
    { "n": "Bono 10A EE. UU.", "v": "4,94 %", "c": "+9 pb (cierre vie.) · 2A 4,69 %", "dir": "up" },
    { "n": "Oro", "v": "≈ 3.656", "c": "+0,1 % a +0,8 % hoy · +3,75 % el viernes", "dir": "up" },
    { "n": "USD/JPY", "v": "—", "c": "plano · EUR/USD 1,0921 · DXY ≈ 104,0", "dir": "" },
    { "n": "VIX", "v": "23,81", "c": "−15,8 % (cierre vie.)", "dir": "up" },
    { "n": "Bitcoin", "v": "≈ 60.100", "c": "+0,9 % hoy", "dir": "up" }
  ],
  "globales": "Asia sigue el rebote tecnológico: Kospi +4,8 % (5.151), Taiex +4,1 % (40.922), Nikkei +2,2 % (60.000), ASX +1,1 % (8.929), Shanghai +1,0 % (3.642), Hang Seng +0,7 % (22.842). China: PMI manufacturero oficial 49,4 (49,3 previo), aún en contracción. En España, los partidos de derecha logran mayoría absoluta en las elecciones anticipadas del domingo. Europa abre a las 09:00; hoy, IPC preliminar alemán (14:00).",
  "agenda": [
    { "h": "14:00", "e": "IPC preliminar de Alemania (previo 2,8 % a/a)", "imp": "medio" },
    { "h": "15:30", "e": "Apertura de Wall Street", "imp": "medio" },
    { "h": "15:45", "e": "PMI de Chicago (previo 55,3)", "imp": "bajo" },
    { "h": "22:00", "e": "Cierre de Wall Street", "imp": "bajo" },
    { "h": "1 dic", "e": "ISM manufacturero (16:00) · IPC preliminar de la eurozona", "imp": "alto" },
    { "h": "2–3 dic", "e": "ADP (miércoles, 14:15) · ISM de servicios (jueves, 16:00)", "imp": "medio" },
    { "h": "4 dic", "e": "Empleo de noviembre (nóminas y paro, 14:30)", "imp": "alto" },
    { "h": "8–9 dic", "e": "FOMC: subida de 25 pb descontada al ≈ 97 %", "imp": "alto" }
  ],
  "resultados": "Hoy: no he encontrado resultados relevantes del Nasdaq 100. Los resultados de esta semana no están confirmados en mis fuentes.",
  "pesados": [
    { "t": "NVDA", "v": "+0,80 % (vie.)", "dir": "up" },
    { "t": "AAPL", "v": "—", "dir": "" },
    { "t": "MSFT", "v": "+0,60 % (vie.)", "dir": "up" },
    { "t": "AMZN", "v": "+3,96 % (vie.)", "dir": "up" },
    { "t": "META", "v": "+3,13 % (vie.)", "dir": "up" },
    { "t": "GOOGL", "v": "+0,68 % (vie.)", "dir": "up" },
    { "t": "TSLA", "v": "+5,22 % (vie.)", "dir": "up" },
    { "t": "AVGO", "v": "+3,82 % (vie.)", "dir": "up" }
  ],
  "pesados_nota": "Cierres del viernes según Capp Notes; Apple: sin dato. No hay premarket publicado a esta hora. Semis el viernes: SOX +4,69 %, Sandisk +15,96 %.",
  "analisis": {
    "swing": {
      "dir": "up",
      "marco": "Diario / 4H · días a semanas",
      "titulo": "Alcista condicionado: falta romper 27.137",
      "texto": "El doble suelo en 24.976–25.027 y la mejor semana desde abril de 2025 apuntan a un giro, pero la tendencia diaria todavía no ha hecho un máximo creciente: la prueba está en 27.000–27.137. Estrategia: comprar solo tras un cierre diario por encima de 27.137 (en el retroceso), o en un retroceso a 26.351–26.514 que aguante. El empleo del viernes y la Fed del 9 de diciembre son los riesgos de la semana. Ojo al rollover a MNQH27 a mediados de diciembre.",
      "entrada": "Retroceso a 27.000–27.137 tras cierre diario por encima, o 26.351–26.514",
      "stop": "Cierre diario bajo 26.146",
      "objetivos": ["27.430", "27.838", "28.279"],
      "alternativa": "Alternativa bajista: rechazo claro en 27.000–27.137 con cierre diario de vuelta bajo 26.351 devolvería el sesgo a bajista (→ 25.905 y 25.510)."
    },
    "intradia": {
      "dir": "up",
      "marco": "15 min / 30 min · solo hoy",
      "titulo": "Alcista: comprar retrocesos, cuidado en 27.000–27.137",
      "texto": "Gap alcista con Asia fuerte. Plan: no perseguir la apertura; comprar un retroceso a 26.826–26.900 o 26.638–26.710 que aguante en 15 min. Recoger parte del beneficio en 27.000–27.036 (máximo decreciente). Solo añadir si el precio acepta sobre 27.137 con retesteo.",
      "entrada": "26.826–26.900 o 26.638–26.710 (rechazo alcista en 15 min)",
      "stop": "26.590 (bajo 26.638)",
      "objetivos": ["27.000–27.036", "27.137", "27.263–27.277"],
      "alternativa": "Si el precio cierra 30 min bajo 26.638, se anulan los largos: cortos tácticos hacia 26.500–26.514 y 26.351."
    },
    "nota": "Análisis propio a partir de los niveles publicados por Proptraderz (26–27 nov) y la estructura de price action. Hoy no hay cotización exacta del futuro: los niveles pueden necesitar ajuste en la apertura. No incluye tamaño de posición ni gestión de riesgo personal."
  },
  "aviso_horario": "",
  "fuentes": [
    { "n": "Capp Notes (cierre del viernes)", "url": "https://cappnotes.substack.com/p/closing-look-friday-november-27-2026" },
    { "n": "SquawkNews (futuros de madrugada)", "url": "https://squawknews.com/brief/livecast/2026-11-30" },
    { "n": "NordFX (Asia, materias primas y agenda)", "url": "https://nordfx.com/market-news/market-pulse-november-30-2026" },
    { "n": "ChainCatcher (futuros)", "url": "https://www.chaincatcher.com/en/article/2308847" },
    { "n": "Proptraderz (niveles del futuro NQ, 26–27 nov)", "url": "https://www.proptraderz.com/nq-daily-trade-plan-2026-11-26-27/" }
  ]
};
