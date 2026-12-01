/* Datos del panel. La tarea diaria reescribe SOLO este fichero. */
window.PANEL = {
  "fecha": "Martes 1 de diciembre de 2026",
  "actualizado": "08:10 (Madrid)",
  "contrato": "MNQZ26",
  "contrato_nombre": "Micro E-mini Nasdaq-100 · dic. 2026 (último día de negociación: 18 dic; rollover a MNQH27 unos días antes)",
  "horas": [
    { "n": "Apertura cash", "v": "15:30" },
    { "n": "ISM y JOLTS", "v": "16:00" },
    { "n": "Marvell y otros", "v": "tras 22:00" }
  ],
  "precio": {
    "premarket": "—",
    "cambio": "≈ −0,16 % a +0,3 % (plano)",
    "dir": "",
    "cierre_ayer": "— (futuro) · liquidación del viernes 26.765",
    "gap": "≈ plano",
    "gap_mnq": "≈ 0 $ por contrato MNQ"
  },
  "sesgo": {
    "dir": "up",
    "titulo": "Alcista prudente: ojo a Huang en el Congreso",
    "confianza": 2,
    "texto": "Ayer el Nasdaq subió un 1,45 % (24.479) y cerró noviembre con un −3,8 %, liderado por Alphabet (+7,35 %), Micron (+6,7 %), la ciberseguridad (Palo Alto +10 %, Cloudflare +11,7 %) y Anthropic (+15 %, máximo desde su debut); Nvidia se quedó atrás. El futuro NQ llegó a cotizar en 27.052 (+1,07 %) por la mañana, ya sobre el nivel de confirmación de 27.000. Esta madrugada está plano (entre −0,16 % y +0,3 % según la fuente): hoy Jensen Huang declara a puerta cerrada ante comisiones de la Cámara por el posible caso de espionaje chino, a las 16:00 salen el ISM manufacturero y JOLTS, y tras el cierre publican Marvell, Okta, MongoDB y Credo. La subida de la Fed del 9 de diciembre está descontada al 96 %.",
    "condicion": "Alcista mientras el precio aguante 26.765–27.000. Aceptación sobre 27.137 → 27.394–27.430; pérdida de 26.765 (liquidación del viernes) → 26.638 y 26.351."
  },
  "ayer": {
    "titulo": "Qué pasó ayer · lunes 30 nov",
    "etiqueta": "Nasdaq +1,45 %",
    "dir": "up",
    "resumen": "La tecnología sigue rebotando en el último día de noviembre. Nasdaq +1,45 % (24.479,21), S&P 500 +0,65 % (7.344,73; −3,1 % en noviembre, tercer mes seguido a la baja), Dow +0,10 % (50.823,73) y Russell 2000 +0,04 % (2.751,27). En el mes, el Nasdaq cayó un 3,8 % y el Dow un 1,8 %. Lideró comunicaciones (+4,03 %), con Alphabet +7,35 % (295,16 $, su mayor subida desde abril); tecnología +0,91 %; a la cola, consumo básico (−1,58 %) e inmobiliario (−0,97 %). Micron +6,7 %, Lumentum +7 %, Palo Alto +10,1 %, Cloudflare +11,7 %, Bloom Energy +18,6 %; Anthropic +15 % (máximo desde su debut). Bono a 10 años 4,93 % (−1 pb), 2 años 4,74 % (+5 pb), WTI 82,73 $, oro 3.626,20 $, VIX 21,96 (−7,8 %), bitcoin ≈ 58.700 (−23,9 % desde el 30 oct). Nasdaq 100: cierre —. Futuro NQ: liquidación del viernes 26.765; 27.052 (+1,07 %) a media mañana del lunes; cierre del lunes: —.",
    "indices": [
      { "n": "Nasdaq", "v": "+1,45 %", "dir": "up" },
      { "n": "S&P 500", "v": "+0,65 %", "dir": "up" },
      { "n": "Dow", "v": "+0,10 %", "dir": "up" },
      { "n": "Russell 2000", "v": "+0,04 %", "dir": "up" }
    ]
  },
  "noticias": [
    { "t": "Jensen Huang declara hoy a puerta cerrada ante comisiones de la Cámara por el posible caso de espionaje chino; Nvidia cayó un 25 % en noviembre", "v": "1 dic", "dir": "" },
    { "t": "Alphabet sube un 7,35 % y lidera al Nasdaq en el último día de noviembre", "v": "GOOGL +7,35 %", "dir": "up" },
    { "t": "Anthropic sube un 15 % hasta su máximo desde el debut; la ciberseguridad se dispara (Palo Alto +10 %, Cloudflare +11,7 %)", "v": "ANT +15 %", "dir": "up" },
    { "t": "Tras el cierre: Marvell, Okta, MongoDB, Credo y Nio; ayer fuera de hora, Rubrik −9 % pese a batir", "v": "MRVL", "dir": "" },
    { "t": "Hoy ISM manufacturero y JOLTS (16:00); la subida de la Fed del 9 de diciembre, descontada al 96 %", "v": "96 %", "dir": "dn" },
    { "t": "El crudo rebota (Brent ≈ 92 $, +1,7 %) y el dólar se mantiene cerca de máximos de 20 meses", "v": "Brent +1,7 %", "dir": "dn" }
  ],
  "noticias_nota": "Futuro NQ: TipRanks (−0,16 % a las 07:39 Madrid) e IC Markets (+0,3 %, «lunes por la noche»), sin nivel publicado. No he encontrado la cotización exacta ni el cierre del lunes: el precio sale como «—». Cierres del lunes: Avalon Capital Research y Eurasia Business News; no he encontrado el cierre del Nasdaq 100.",
  "estructura": {
    "h4": "Giro alcista en curso. Tras el doble suelo en 24.976,5–25.027,5, el futuro superó el lunes por la mañana el nivel de confirmación de 27.000 (27.052) y se mueve en la zona 27.000–27.137, el último máximo decreciente de la secuencia bajista desde el récord. No he encontrado el cierre del lunes, así que no puedo confirmar si el cierre diario quedó por encima de 27.137: esa es la condición para dar por bueno el giro de fondo.",
    "h1": "Alcista con consolidación: máximos y mínimos crecientes desde 25.027,5 y lateral de madrugada sin dirección. El nivel que no debe perderse es 26.765 (liquidación del viernes): volver ahí cerraría el gap del lunes e invalidaría el tono alcista. Máx./mín. nocturnos: —."
  },
  "fuerza": [
    { "n": "Bloom Energy (lun.)", "v": "+18,64 %", "pct": 100, "dir": "up" },
    { "n": "Anthropic (lun.)", "v": "≈ +15 %", "pct": 80, "dir": "up" },
    { "n": "Cloudflare (lun.)", "v": "+11,69 %", "pct": 63, "dir": "up" },
    { "n": "Palo Alto (lun.)", "v": "+10,14 %", "pct": 54, "dir": "up" },
    { "n": "Alphabet (lun.)", "v": "+7,35 %", "pct": 39, "dir": "up" },
    { "n": "Micron (lun.)", "v": "+6,73 %", "pct": 36, "dir": "up" },
    { "n": "Comunicaciones (lun.)", "v": "+4,03 %", "pct": 22, "dir": "up" },
    { "n": "Nasdaq (lun.)", "v": "+1,45 %", "pct": 8, "dir": "up" },
    { "n": "Inmobiliario (lun.)", "v": "−0,97 %", "pct": 5, "dir": "dn" },
    { "n": "Consumo básico (lun.)", "v": "−1,58 %", "pct": 8, "dir": "dn" }
  ],
  "fuerza_nota": "Sectores, índices y valores del lunes: Avalon Capital Research y Eurasia Business News. Nvidia se quedó atrás (sin %).",
  "niveles": [
    { "n": "Resistencia 3 · máx. decreciente previo (Proptraderz)", "v": "27.810–27.838", "tipo": "r" },
    { "n": "Resistencia 2 · Proptraderz", "v": "27.394–27.430", "tipo": "r" },
    { "n": "Resistencia 1 · giro alcista diario (Proptraderz)", "v": "27.085–27.137", "tipo": "r" },
    { "n": "Cotización del futuro (lunes, ≈ 11:40 Madrid)", "v": "27.052", "tipo": "precio" },
    { "n": "Soporte 1 · nivel de confirmación (Orderflow)", "v": "27.000", "tipo": "s" },
    { "n": "Soporte 2 · liquidación del viernes", "v": "26.765", "tipo": "s" },
    { "n": "Soporte 3 · Proptraderz", "v": "26.638–26.710", "tipo": "s" },
    { "n": "Soporte 4 · Proptraderz", "v": "26.500–26.514", "tipo": "s" },
    { "n": "Soporte 5 · antigua resistencia clave", "v": "26.351–26.400", "tipo": "s" }
  ],
  "niveles_nota": "Niveles del futuro NQ (diciembre): Orderflowfutures (30 nov: liquidación del viernes y nivel de 27.000) y Proptraderz (26–27 nov). La referencia de precio es la última cotización publicada que he encontrado (lunes por la mañana), no la de hoy. RSI: —.",
  "escenarios": {
    "principal": { "titulo": "Escenario principal · consolidación sobre 27.000", "dir": "up", "texto": "El precio digiere el rebote entre 26.765 y 27.137 a la espera de Huang y del ISM. Si aguanta sobre 27.000 y supera 27.137, se abre 27.394–27.430.", "gatillo": "Gatillo: cierre de 30 min sobre 27.137 tras el ISM (16:00)" },
    "alternativo": { "titulo": "Alternativo · se cierra el gap del lunes", "dir": "dn", "texto": "Titulares negativos del interrogatorio a Huang o un ISM fuerte que refuerce la subida de la Fed devuelven el precio a 26.765 y, por debajo, a 26.638–26.710.", "gatillo": "Gatillo: cierre de 30 min bajo 27.000" },
    "invalidacion": "Invalidación: cierre de 4H bajo 26.638 anula el sesgo alcista (→ 26.351); cierre diario sobre 27.137 confirma el giro (→ 27.430 y 27.838)."
  },
  "intermercado": [
    { "n": "Brent", "v": "≈ 92,0", "c": "+1,7 % hoy · WTI ≈ 83,8", "dir": "up" },
    { "n": "Bono 10A EE. UU.", "v": "≈ 4,93–4,98 %", "c": "4,93 % cierre lun. · 2A 4,74 %", "dir": "up" },
    { "n": "Oro", "v": "≈ 3.665", "c": "plano hoy · 3.626 cierre lun.", "dir": "" },
    { "n": "USD/JPY", "v": "—", "c": "dólar cerca de máximos de 20 meses", "dir": "" },
    { "n": "VIX", "v": "21,96", "c": "−7,8 % (cierre lun.)", "dir": "up" },
    { "n": "Bitcoin", "v": "≈ 58.700", "c": "−2,1 % (lun.) · −23,9 % desde el 30 oct", "dir": "dn" }
  ],
  "globales": "Asia mixta: el Kospi llegó a subir un 3 % por los chips y cerró ≈ +1,2 % (más del 2 % según otras fuentes); Nikkei +0,4 % a +0,6 %, ASX +0,4 % a +1,1 %; a la baja, Hang Seng −0,8 % a −0,9 % y Shanghai −0,6 % (CSI 300 −0,5 %). Las cifras varían según la hora de cada fuente. Europa abre a las 09:00; hoy, IPC preliminar de la eurozona.",
  "agenda": [
    { "h": "11:00", "e": "IPC preliminar de la eurozona", "imp": "medio" },
    { "h": "15:30", "e": "Apertura de Wall Street", "imp": "medio" },
    { "h": "16:00", "e": "ISM manufacturero de noviembre (previo 55,5) y ofertas de empleo JOLTS", "imp": "alto" },
    { "h": "Durante el día", "e": "Jensen Huang, entrevista a puerta cerrada en la Cámara · Bowman (Fed) en la Cámara", "imp": "alto" },
    { "h": "Tras cierre", "e": "Marvell, Okta, MongoDB, Credo y Nio: resultados", "imp": "medio" },
    { "h": "2–3 dic", "e": "ADP (miércoles, 14:15) · ISM de servicios (jueves, 16:00)", "imp": "medio" },
    { "h": "4 dic", "e": "Empleo de noviembre (14:30)", "imp": "alto" },
    { "h": "8–9 dic", "e": "FOMC: subida de 25 pb descontada al ≈ 96 %", "imp": "alto" }
  ],
  "resultados": "Hoy tras el cierre: Marvell, Okta, MongoDB, Credo Technology y Nio. Ayer tras el cierre: Rubrik (≈ −9 % pese a batir), Bloom Energy (≈ +7 % adicional).",
  "pesados": [
    { "t": "NVDA", "v": "a la zaga (lun.; sin %)", "dir": "" },
    { "t": "AAPL", "v": "—", "dir": "" },
    { "t": "MSFT", "v": "—", "dir": "" },
    { "t": "AMZN", "v": "—", "dir": "" },
    { "t": "META", "v": "—", "dir": "" },
    { "t": "GOOGL", "v": "+7,35 % (lun.)", "dir": "up" },
    { "t": "TSLA", "v": "—", "dir": "" },
    { "t": "AVGO", "v": "—", "dir": "" }
  ],
  "pesados_nota": "Mis fuentes del cierre del lunes solo dan Alphabet; de Nvidia dicen que «se quedó atrás» sin cifra. No hay premarket publicado a esta hora. Memoria: Micron +6,73 %.",
  "analisis": {
    "swing": {
      "dir": "up",
      "marco": "Diario / 4H · días a semanas",
      "titulo": "Alcista condicionado: confirmar sobre 27.137",
      "texto": "El doble suelo en 24.976–25.027 y dos semanas de rebote apuntan a un giro, y el futuro ya ha cotizado sobre 27.000. Falta el cierre diario sobre 27.137 para confirmar el primer máximo creciente. La semana tiene riesgos claros (Huang en el Congreso hoy, empleo el viernes y Fed el 9): comprar retrocesos a 26.765–27.000 que aguanten, con stop amplio. Se acerca el rollover a MNQH27 (mediados de diciembre).",
      "entrada": "26.765–27.000 (retroceso que aguante en 4H)",
      "stop": "Cierre diario bajo 26.351",
      "objetivos": ["27.430", "27.838", "28.279"],
      "alternativa": "Alternativa bajista: rechazo en 27.137 y cierre diario bajo 26.638 devolvería el sesgo a neutral-bajista (→ 26.146 y 25.905)."
    },
    "intradia": {
      "dir": "",
      "marco": "15 min / 30 min · solo hoy",
      "titulo": "Neutral: esperar al ISM y a Huang",
      "texto": "Apertura plana con dos catalizadores: el ISM (16:00) y los titulares del interrogatorio a Huang. Plan: no operar antes de las 16:00. Después, comprar un retroceso a 27.000 que aguante en 15 min, o vender un rechazo claro en 27.085–27.137. Si el precio pierde 26.765, el tono del día pasa a bajista.",
      "entrada": "Compra en 27.000 / venta en 27.085–27.137 (rechazo en 15 min)",
      "stop": "26.940 en la compra / 27.190 en la venta",
      "objetivos": ["27.137 o 27.000 (extremo opuesto)", "27.263–27.277 / 26.765"],
      "alternativa": "Ruptura: cierre de 30 min sobre 27.137 → largos en el retesteo hacia 27.394–27.430; bajo 26.765 → cortos hacia 26.638–26.710."
    },
    "nota": "Análisis propio a partir de los niveles publicados (Orderflowfutures, Proptraderz) y la estructura de price action. Hoy no hay cotización exacta del futuro ni cierre del lunes: los niveles pueden necesitar ajuste en la apertura. No incluye tamaño de posición ni gestión de riesgo personal."
  },
  "aviso_horario": "",
  "fuentes": [
    { "n": "Avalon Capital Research (cierre del lunes)", "url": "https://avaloncapitalresearch.substack.com/p/closing-bell-nov-30-2026" },
    { "n": "Orderflowfutures (futuro NQ, 30 nov)", "url": "https://orderflowfutures.com/en/sessions/nq/2026-11-30" },
    { "n": "TipRanks (futuros, Huang y resultados)", "url": "https://www.tipranks.com/news/markets-enter-december-with-huangs-congressional-interview-in-focus" },
    { "n": "IC Markets (futuros, Asia y materias primas)", "url": "https://www.icmarkets.com.au/blog/u-s-futures-edge-higher-as-november-ends-1st-december-2026-ic-markets/" },
    { "n": "Eurasia Business News (cierre y fuera de hora)", "url": "https://eurasiabusinessnews.com/2026/12/01/u-s-stock-market-today-november-30-2026-nasdaq-leads-as-tech-rally-rolls-on-oil-at-84-and-gold-at-3665/" },
    { "n": "Proptraderz (niveles del futuro NQ, 26–27 nov)", "url": "https://www.proptraderz.com/nq-daily-trade-plan-2026-11-26-27/" }
  ]
};
