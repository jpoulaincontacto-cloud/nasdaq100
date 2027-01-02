/* Datos del panel. La tarea diaria reescribe SOLO este fichero. */
window.PANEL = {
  "fecha": "Viernes 1 de enero de 2027",
  "actualizado": "08:06 (Madrid)",
  "contrato": "MNQH27",
  "contrato_nombre": "Micro E-mini Nasdaq-100 · marzo 2027",
  "horas": [
    { "n": "Mercado", "v": "Cerrado (Año Nuevo)" },
    { "n": "Reapertura", "v": "Lunes 4 ene" }
  ],
  "precio": {
    "premarket": "— (sin cotización nocturna en mis fuentes)",
    "cambio": "—",
    "dir": "",
    "cierre_ayer": "≈ 27.790 (miércoles, estimado: ≈ 28.020 −0,83 %)",
    "gap": "—",
    "gap_mnq": "—"
  },
  "sesgo": {
    "dir": "dn",
    "titulo": "Neutral-bajista: actas duras y tercer día de caídas en el último día del año",
    "confianza": 2,
    "texto": "Ayer, tercera sesión seguida a la baja tras unas actas de la Fed duras: Nasdaq −0,83 % (24.729,82), S&P 500 −0,84 % (7.331,44), Dow −0,98 % (49.962,51, de nuevo bajo 50.000) y Russell −1,5 %. Según las actas, casi todos los miembros esperan más subidas en 2027, un par vieron posibles movimientos de más de 25 pb y dos votantes habrían apoyado 50 pb en diciembre. La probabilidad de una subida en enero llega al 85 %. Bajaron Nvidia (−2,5 %; ≈ −27 % en el año), META (−2,3 %), Alphabet (−1,2 %), Broadcom (−1,1 %) y Apple (−1 %). La ciberseguridad subió (Okta +4,8 %, CrowdStrike +3,4 %). El VIX sube a 16,82 y el dólar marca máximos de 22 meses (107,02). Con la caída, el contrato de marzo habría perdido el soporte de 28.000 y estaría probando 27.800 (≈ 27.790, estimado). Mañana entra en vigor la restricción de exportación de chips a China. Hoy es la última sesión del año, en horario normal; mañana, mercado cerrado.",
    "condicion": "Neutral-bajista bajo 28.000. Pérdida de 27.800 → 27.500 y 27.000. Recuperar 28.000 con cierre de 4H devolvería el sesgo alcista."
  },
  "ayer": {
    "titulo": "Qué pasó ayer · miércoles 30 dic",
    "etiqueta": "Nasdaq −0,83 %",
    "dir": "dn",
    "resumen": "Tercer día de caídas, acentuado por las actas de la Fed. Cierres:\n• Nasdaq: −0,83 % (24.729,82).\n• S&P 500: −0,84 % (7.331,44); ≈ +7,1 % en el año.\n• Dow: −0,98 % (49.962,51).\n• Russell 2000: −1,5 % (2.645,17).\n• Nasdaq 100: —.\nActas: casi todos esperan más subidas en 2027, un par ven posibles movimientos de más de 25 pb y la inflación «estancada». Nvidia −2,5 %, META −2,3 % (tercera caída seguida), Alphabet −1,2 %, Broadcom −1,1 %, Apple −1 %, Micron −2 %. Al alza: Okta +4,8 %, CrowdStrike +3,4 %, Palo Alto +3 %, Rubrik +10,2 %. VIX 16,82 (+8,2 %), 10 años 5,06 %, 30 años 5,47 %, DXY 107,02. Brent −2,6 % (87,03 $), WTI −3,3 % (76,36 $), oro −0,6 % (3.522 $), bitcoin ≈ 48.900 $. Futuro NQ: cierre ≈ 27.790 (estimado).",
    "indices": [
      { "n": "Nasdaq", "v": "−0,83 %", "dir": "dn" },
      { "n": "S&P 500", "v": "−0,84 %", "dir": "dn" },
      { "n": "Dow", "v": "−0,98 %", "dir": "dn" },
      { "n": "Russell 2000", "v": "−1,5 %", "dir": "dn" }
    ]
  },
  "noticias": [
    { "t": "Actas de la Fed duras: casi todos esperan más subidas en 2027; un par ven posibles movimientos de más de 25 pb; dos votantes habrían apoyado 50 pb en diciembre", "v": "Fed", "dir": "dn" },
    { "t": "Probabilidad de subida en enero: 85 % (63 % hace un mes)", "v": "enero", "dir": "dn" },
    { "t": "Nvidia cae un 2,5 % y acumula ≈ −27 % en el año; mañana entra en vigor la restricción de exportación de chips a China", "v": "NVDA −2,5 %", "dir": "dn" },
    { "t": "El dólar marca máximos de 22 meses (DXY 107,02); el 30 años, en el 5,47 %", "v": "DXY", "dir": "dn" },
    { "t": "La ciberseguridad, al alza: Okta +4,8 %, CrowdStrike +3,4 %, Palo Alto +3 %", "v": "ciber", "dir": "up" },
    { "t": "Hoy, última sesión de 2026: bolsa en horario normal; los bonos cierran a las 20:00 y los futuros de CME a las 23:00 Madrid; mañana, cerrado", "v": "horario", "dir": "" }
  ],
  "noticias_nota": "No he encontrado una cotización nocturna del futuro del Nasdaq 100 para hoy. El cierre de ayer es una estimación propia (cierre del martes ≈ 28.020 menos la caída del Nasdaq, −0,83 %). Compruébalo en tu gráfico.",
  "estructura": {
    "h4": "Corrección en curso. Tras el máximo de ≈ 28.272 del jueves 24, tres sesiones de caídas con máximos decrecientes llevan al contrato de marzo a la zona de 27.800 (estimado). Perder 28.000 debilita la estructura alcista del giro de diciembre. Si cae también 27.800, el siguiente soporte es 27.500; solo un cierre de 4H bajo 27.500 confirmaría que el giro se ha agotado.",
    "h1": "Bajista de corto plazo: máximos y mínimos decrecientes desde el día 24. Resistencia en 28.000 (antiguo soporte) y soporte en 27.500. Máx./mín. nocturnos: —."
  },
  "fuerza": [
    { "n": "Rubrik (mié.)", "v": "+10,17 %", "pct": 100, "dir": "up" },
    { "n": "Okta (mié.)", "v": "+4,8 %", "pct": 47, "dir": "up" },
    { "n": "CrowdStrike (mié.)", "v": "+3,4 %", "pct": 33, "dir": "up" },
    { "n": "Palo Alto (mié.)", "v": "+3 %", "pct": 29, "dir": "up" },
    { "n": "VIX (mié.)", "v": "+8,17 %", "pct": 80, "dir": "up" },
    { "n": "Nasdaq (mié.)", "v": "−0,83 %", "pct": 8, "dir": "dn" },
    { "n": "Apple (mié.)", "v": "−1 %", "pct": 10, "dir": "dn" },
    { "n": "Russell 2000 (mié.)", "v": "−1,5 %", "pct": 15, "dir": "dn" },
    { "n": "META (mié.)", "v": "−2,34 %", "pct": 23, "dir": "dn" },
    { "n": "Nvidia (mié.)", "v": "−2,53 %", "pct": 25, "dir": "dn" },
    { "n": "WTI (mié.)", "v": "−3,26 %", "pct": 32, "dir": "dn" }
  ],
  "fuerza_nota": "Miércoles: Eurasia Business News y Qanvo.",
  "niveles": [
    { "n": "Resistencia 2 · máx. del jueves 24 (aprox.)", "v": "28.272–28.279", "tipo": "r" },
    { "n": "Resistencia 1 · nivel redondo (antiguo soporte)", "v": "28.000", "tipo": "r" },
    { "n": "Cierre del miércoles (estimado) / precio aprox.", "v": "≈ 27.790", "tipo": "precio" },
    { "n": "Soporte 1 · máx. decreciente previo (contrato de dic.)", "v": "27.810–27.838", "tipo": "s" },
    { "n": "Soporte 2 · nivel redondo", "v": "27.500", "tipo": "s" },
    { "n": "Soporte 3 · nivel redondo", "v": "27.000", "tipo": "s" }
  ],
  "niveles_nota": "No he encontrado niveles publicados ni cotización nocturna del contrato de marzo (MNQH27). El precio (≈ 27.790) es una estimación: compruébalo en tu gráfico antes de operar. Niveles redondos y orientativos de Proptraderz (contrato de diciembre). RSI: —.",
  "escenarios": {
    "principal": { "titulo": "Escenario principal · último día con poco volumen, presión bajista", "dir": "dn", "texto": "Tras las actas duras y el dólar en máximos, el precio no recupera 28.000 y se mueve entre 27.500 y 28.000 en una sesión de cierre de año con poco volumen. Posibles ventas por motivos fiscales o de cierre de año.", "gatillo": "Gatillo: rechazo en 28.000 o cierre de 30 min bajo 27.800 tras la apertura (15:30)" },
    "alternativo": { "titulo": "Alternativo · rebote de última hora (Santa Claus)", "dir": "up", "texto": "Tras tres días de caídas, compras de cierre de año y una cobertura de cortos devuelven el precio sobre 28.000, hacia 28.272.", "gatillo": "Gatillo: cierre de 30 min sobre 28.000" },
    "invalidacion": "Invalidación: cierre de 4H bajo 27.500 confirmaría el agotamiento del giro (→ 27.000); cierre de 4H sobre 28.279 lo reactivaría."
  },
  "posicionamiento": {
    "cot": {
      "fecha": "CFTC · datos del lunes 28 dic",
      "grupos": [
        { "n": "Gestoras", "d": "Asset managers · dinero lento", "neto": "+75.383", "cambio": "+970", "pct": 71, "dir": "up", "dir_cambio": "up" },
        { "n": "Fondos apalancados", "d": "Leveraged funds · hedge funds", "neto": "−14.115", "cambio": "−338", "pct": 79, "dir": "dn", "dir_cambio": "dn" },
        { "n": "Dealers", "d": "Bancos · suelen ser contrapartida", "neto": "−64.260", "cambio": "+2.579", "pct": 35, "dir": "dn", "dir_cambio": "up" },
        { "n": "Pequeños operadores", "d": "No declarables", "neto": "+9.448", "cambio": "−936", "pct": 47, "dir": "up", "dir_cambio": "dn" }
      ],
      "sesgo": "Fondo neutral-alcista",
      "sesgo_dir": "up",
      "sesgo_nota": "Sin extremos: el COT no da señal de giro",
      "lectura": "Las gestoras siguen claramente largas y estables, el apoyo de fondo del índice. Los hedge funds están ligeramente cortos: pasaron de largos a cortos con el vencimiento de diciembre, que recortó el interés abierto un 23 %, y apenas se han movido desde entonces. Si el precio recupera resistencias, esos cortos pueden alimentar la subida al cerrarse.",
      "nota": "Futuros del Nasdaq 100 (NQ + MNQ), posiciones netas en contratos. Percentil: posición neta frente a los últimos 3 años (0 = la más corta, 100 = la más larga). Próximo informe: lunes 4 ene, 21:30 (datos del miércoles 30). La CFTC publica los miércoles y viernes a las 21:30 (Madrid)."
    },
    "opciones": {
      "fecha": "Cierre jue 31 dic · vencimiento 15 ene",
      "metricas": [
        { "n": "Gamma neta", "v": "−3,06 MM $", "c": "negativa: más volatilidad", "dir": "dn" },
        { "n": "Ratio put/call", "v": "1,10", "c": "cobertura alta, sin pánico", "dir": "" },
        { "n": "Rango esperado", "v": "± 640 pts", "c": "±2,3 % hasta el vie 8", "dir": "" }
      ],
      "niveles": [
        { "n": "Call wall por interés abierto · techo lejano", "ref": "QQQ 700", "v": "29.065", "tipo": "r" },
        { "n": "Call wall por gamma · freno de subidas", "ref": "QQQ 680", "v": "28.235", "tipo": "r" },
        { "n": "Max pain · imán al vencimiento del 15 ene", "ref": "QQQ 667", "v": "27.695", "tipo": "ref" },
        { "n": "Cierre del jueves 31 (estimado)", "ref": "", "v": "≈ 27.520", "tipo": "precio" },
        { "n": "Put wall por gamma · colchón de caídas", "ref": "QQQ 650", "v": "26.990", "tipo": "s" },
        { "n": "Put wall por interés abierto · suelo lejano", "ref": "QQQ 600", "v": "24.915", "tipo": "s" }
      ],
      "lectura": "El call wall de 28.235 coincide con la resistencia de 28.196 (máximo del miércoles) y el max pain de 27.695 con el soporte de 27.635. Con gamma negativa, los dealers amplifican los movimientos: si pierde 27.635, la caída puede acelerarse hacia el put wall de 26.990.",
      "nota": "Niveles de opciones del QQQ convertidos con el cierre del índice (×41,14) y la diferencia estimada del contrato de marzo (+0,9 %). Son aproximados: úsalos como zonas, no como precios exactos."
    },
    "veredicto": {
      "estado": "neutral",
      "titulo": "NEUTRAL",
      "puntuacion": 1,
      "texto": "Sin ventaja clara: ni largos ni cortos por posicionamiento. Opera solo tu price action.",
      "factores": [
        { "s": 1, "n": "Gestoras", "t": "largas y estables (percentil 71)" },
        { "s": 0, "n": "Hedge funds", "t": "algo cortos, sin extremo: combustible si sube" },
        { "s": -1, "n": "Gamma negativa", "t": "con el precio bajo 27.635, amplifica las caídas" },
        { "s": 1, "n": "Max pain", "t": "27.695 por encima del precio: imán al alza hacia el 15 ene" },
        { "s": 0, "n": "Put/call", "t": "1,10, normal: ni pánico ni euforia" }
      ],
      "a_verde": "Si recupera 27.695 y cierra 1H sobre 27.963: la gamma deja de jugar en contra.",
      "a_rojo": "Si cierra 1H bajo 27.500: con gamma negativa, camino abierto hacia el put wall de 26.990."
    }
  },
  "agenda": [
    { "h": "14:30", "e": "Peticiones semanales de subsidio por desempleo (est. ≈ 188.000)", "imp": "medio" },
    { "h": "15:30", "e": "Apertura de Wall Street (horario normal)", "imp": "medio" },
    { "h": "20:00", "e": "Cierre anticipado del mercado de bonos (14:00 ET, recomendación SIFMA)", "imp": "bajo" },
    { "h": "22:00", "e": "Cierre de Wall Street: última sesión de 2026", "imp": "medio" },
    { "h": "23:00", "e": "Cierre de los futuros de CME (17:00 ET), sin sesión nocturna", "imp": "medio" },
    { "h": "1 ene", "e": "Año Nuevo: mercado cerrado; entra en vigor la restricción de exportación de chips a China", "imp": "alto" },
    { "h": "3 ene", "e": "Reapertura de Globex (domingo, 18:00 ET / 00:00 Madrid del lunes)", "imp": "bajo" }
  ],
  "resultados": "Hoy: no hay resultados relevantes del Nasdaq 100.",
  "pesados": [
    { "t": "NVDA", "v": "−2,53 %", "dir": "dn" },
    { "t": "AAPL", "v": "−1 %", "dir": "dn" },
    { "t": "MSFT", "v": "—", "dir": "" },
    { "t": "AMZN", "v": "—", "dir": "" },
    { "t": "META", "v": "−2,34 %", "dir": "dn" },
    { "t": "GOOGL", "v": "−1,23 %", "dir": "dn" },
    { "t": "TSLA", "v": "—", "dir": "" },
    { "t": "AVGO", "v": "−1,1 %", "dir": "dn" }
  ],
  "pesados_nota": "Miércoles: Eurasia Business News y Qanvo. Sin datos de Microsoft, Amazon ni Tesla. Premarket: —.",
  "analisis": {
    "swing": {
      "dir": "dn",
      "marco": "Diario / 4H · días a semanas",
      "titulo": "En pausa: esperar a enero; vigilar 27.500",
      "texto": "Las actas duras y tres días de caídas han roto el soporte de 28.000. Si llevas largos desde 27.800–28.000, el stop sigue en el cierre de 4H bajo 27.500. Para posiciones nuevas, mejor esperar a la primera semana de enero, con más volumen: un rebote sobre 28.000 reactivaría los largos; un cierre bajo 27.500 abriría cortos hacia 27.000.",
      "entrada": "Sin entrada nueva hoy (esperar a enero)",
      "stop": "Largos existentes: cierre de 4H bajo 27.500",
      "objetivos": ["28.000", "28.279", "—"],
      "alternativa": "Cierre diario bajo 27.500 → sesgo bajista de swing hacia 27.000 y 26.765."
    },
    "intradia": {
      "dir": "dn",
      "marco": "15 min / 30 min · solo hoy",
      "titulo": "Último día: vender el rechazo en 28.000 con tamaño mínimo",
      "texto": "Sesión de fin de año con poco volumen y movimientos erráticos. Plan: vender un rebote a 28.000 con rechazo en 15 min, o la ruptura de 27.800 con cierre de 30 min. Cerrar todo antes de las 21:45: mañana no hay mercado y el fin de semana es largo.",
      "entrada": "28.000 (rechazo en 15 min) o ruptura de 27.800",
      "stop": "28.070 (o 27.880 si se entra en la ruptura)",
      "objetivos": ["27.700", "27.600", "27.500"],
      "alternativa": "Si el precio cierra 30 min sobre 28.000, largos tácticos hacia 28.150 y 28.272."
    },
    "nota": "Análisis propio a partir de niveles redondos, niveles de Proptraderz del contrato de diciembre (orientativos) y la estructura de price action. Precio estimado: confirmar en el gráfico. No incluye tamaño de posición ni gestión de riesgo personal."
  },
  "aviso_horario": "🎆 Hoy, viernes 1 de enero de 2027, Año Nuevo: Wall Street y los futuros de CME están cerrados. No hay sesión ni datos. Globex reabre el domingo 3 a las 18:00 ET (00:00 Madrid del lunes) y la bolsa, el lunes 4 de enero. Hoy entra en vigor la restricción de exportación de chips de IA a China. El resto del panel es el del jueves 31 por la mañana, antes de la última sesión de 2026.",
  "fuentes": [
    { "n": "CFTC Traders in Financial Futures (vía Qentari)", "url": "https://research.qentari.com/cot/nq" },
    { "n": "OptionsMatrixPro (muros y max pain del QQQ)", "url": "https://www.optionsmatrixpro.com/options/qqq" },
    { "n": "OptionCharts (gamma neta del QQQ)", "url": "https://optioncharts.io/options/QQQ/gamma-exposure" },
    { "n": "Eurasia Business News (cierre del miércoles, actas, pesados, materias primas, agenda)", "url": "https://eurasiabusinessnews.com/2026/12/31/stock-market-today-december-30-2026-wall-street-falls-for-a-third-day-after-hawkish-fed-minutes/" },
    { "n": "Qanvo (actas, VIX, bonos, pesados)", "url": "https://qanvo.app/briefings/2026-12-30/after-close" },
    { "n": "QuantVPS (horarios de Nochevieja)", "url": "https://www.quantvps.com/market-hours/new-years-eve" },
    { "n": "Proptraderz (niveles del futuro NQ, contrato de dic.)", "url": "https://www.proptraderz.com/nq-daily-trade-plan-2026-11-26-27/" }
  ]
};
