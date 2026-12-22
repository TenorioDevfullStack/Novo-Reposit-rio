export const summaries:Record<string,[string,string,string]>={
  "Onde Descartar SP": [
    "JavaScript · PWA",
    "Find nearby drop-off sites in São Paulo, check accepted materials and plan a route. The guide covers 130 sites and 261 offline pages.",
    "Encuentra puntos de entrega en São Paulo, consulta los materiales aceptados y planifica tu ruta. La guía cubre 130 puntos y 261 páginas sin conexión."
  ],
  "Bancada de Comandos": [
    "DIN",
    "Practice wiring an electrical control panel in five exercises. Move components along a DIN rail and check connections. ChatGPT sign-in required.",
    "Practica el cableado de un tablero de control en cinco ejercicios. Mueve componentes por un riel DIN y comprueba conexiones. Requiere iniciar sesión en ChatGPT."
  ],
  "Radar Shopee": [
    "Python · SQLite · Telegram",
    "A bot selects Shopee offers across categories and posts affiliate links to Telegram. Tested in a real channel with up to three posts per day.",
    "Un bot selecciona ofertas de Shopee y publica enlaces de afiliados en Telegram. Se probó en un canal real con hasta tres publicaciones al día."
  ],
  "Brotália": [
    "JavaScript · Vite · Node.js",
    "A browser farming game with planting, trading and village life. Progress is saved locally every 30 seconds.",
    "Juego de granja en el navegador con cultivos, comercio y vida en la aldea. Guarda el progreso localmente cada 30 segundos."
  ],
  "Empório da Música AI": [
    "Python · Groq · RAG · SQLite",
    "A retail assistant checks prices and inventory in SQLite and retrieves store policies. On 20 questions, MiniLM with pgvector found the reference section in the top three 15 times, compared with 6 for BM25.",
    "Un asistente consulta precios y existencias en SQLite y recupera políticas de la tienda. En 20 preguntas, MiniLM con pgvector encontró la sección esperada entre los tres primeros resultados en 15 casos y BM25 en 6."
  ],
  "SmartDev AI": [
    "TypeScript · Node.js · Docker",
    "A WhatsApp agent with an operations dashboard, conversation history and handoff to a human operator.",
    "Agente de WhatsApp con panel de gestión, historial y transferencia de la conversación a una persona."
  ],
  "Ouvido de Máquina": [
    "Python · Isolation Forest",
    "FIAP team project on pump sounds. I helped decide what to implement and proposed comparing two pumps. On pump 02, amplitude detected 61 of 111 anomalies and Isolation Forest detected 29.",
    "Proyecto en equipo de FIAP sobre sonidos de bombas. Participé en las decisiones y propuse comparar dos bombas. En la bomba 02, la amplitud detectó 61 de 111 anomalías e Isolation Forest detectó 29."
  ],
  "Energy Intelligence AI": [
    "Python · Pandas · Scikit-learn",
    "Compares actual and predicted electrical loads using synthetic readings to flag anomalies.",
    "Compara la carga eléctrica observada con la prevista mediante lecturas sintéticas para detectar anomalías."
  ],
  "SmartPrice AI": [
    "Python · Pandas · Scikit-learn",
    "Explores 63,164 apartment transactions in São Paulo and uses a time-based split to evaluate price estimates.",
    "Analiza 63.164 transacciones de apartamentos en São Paulo y utiliza una división temporal para evaluar estimaciones de precios."
  ],
  "FarmTech Solutions — Fase 7": [
    "ESP32 · AWS EC2 · SNS",
    "A simulated sensor sends readings from Wokwi to AWS EC2 and triggers email alerts via SNS.",
    "Un sensor simulado envía lecturas desde Wokwi a AWS EC2 y genera alertas por correo mediante SNS."
  ],
  "Visão Computacional — YOLO + CNN": [
    "YOLO · CNN · Python",
    "Compares a custom YOLO detector, a pretrained model and a convolutional network trained from scratch.",
    "Compara un detector YOLO personalizado, un modelo preentrenado y una red convolucional entrenada desde cero."
  ],
  "AstroMonitor": [
    "Python · Scikit-learn",
    "Satellite monitoring project combining machine learning and computer vision to estimate wildfire risk.",
    "Proyecto de monitoreo satelital que combina aprendizaje automático y visión artificial para estimar el riesgo de incendios forestales."
  ],
  "SafeHarvest AI": [
    "Python · Gradient Boosting",
    "FIAP challenge with Sompo Seguros to estimate environmental and operational risks for farm machinery.",
    "Reto de FIAP con Sompo Seguros para estimar riesgos ambientales y operativos de maquinaria agrícola."
  ],
  "Vitrine": [
    "MongoDB · TypeScript · React",
    "An online store with flexible category schemas, aggregation pipelines and a checkout flow using multi-document transactions.",
    "Tienda con esquemas flexibles por categoría, agregaciones y transacciones de varios documentos al finalizar la compra."
  ],
  "ImobAI": [
    "Next.js · Gemini · TypeScript",
    "Generates property listing captions from photos using Gemini.",
    "Genera textos para anuncios inmobiliarios a partir de fotos con Gemini."
  ],
  "ObraGest": [
    "Next.js · TypeScript · PostgreSQL",
    "Construction management dashboards for projects, budgets and financial tracking. The public repository covers the landing page.",
    "Paneles de gestión de obras para proyectos, presupuestos y finanzas. El repositorio público contiene la página de presentación."
  ],
  "StockManager": [
    "JavaScript · CSV",
    "Inventory tracking and exportable reports for maintenance teams, inspired by my experience coordinating supplies.",
    "Control de inventario e informes exportables para equipos de mantenimiento, inspirado en mi experiencia con la gestión de materiales."
  ]
}

export const projectNotes:Record<string,[string,string]> = {
  "Onde Descartar SP": [
    "Compare accepted materials and estimate debris volume from pile dimensions. Synced guides work offline. Maps and routes require a connection.",
    "Compara los materiales admitidos y estima el volumen de escombros según las dimensiones de la pila. Las guías sincronizadas funcionan sin conexión. El mapa y las rutas requieren internet."
  ],
  "Bancada de Comandos": [
    "Exercises progress from three-phase power to a direct-on-line starter with a holding circuit. Test a 24 V DC supply and verify each terminal before advancing.",
    "Los ejercicios van desde la alimentación trifásica hasta el arranque directo con enclavamiento. Prueba una fuente de 24 V CC y verifica cada borne antes de avanzar."
  ],
  "Radar Shopee": [
    "Scheduled requests use the Shopee affiliate API. Sub IDs track traffic sources, and a local log enforces posting limits.",
    "Las consultas programadas usan la API de afiliados de Shopee. Los identificadores secundarios indican el origen de las visitas y un registro local controla el límite de publicaciones."
  ],
  "Brotália": [
    "Weather affects watering and growth. Four villagers have daily routines. Artwork comes from Daniel Diggle’s Sunnyside World pack.",
    "El clima afecta al riego y al crecimiento. Cuatro habitantes siguen rutinas diarias. Los gráficos proceden de Sunnyside World, de Daniel Diggle."
  ],
  "Empório da Música AI": [
    "Code checks discounts against a fixed catalog. Policy answers cite manual sections and pages. Five recorded Groq runs cover tool calls, invalid arguments and escalation.",
    "El código verifica los descuentos en un catálogo fijo. Las respuestas sobre políticas citan secciones y páginas del manual. Cinco ejecuciones con Groq documentan las herramientas, los argumentos no válidos y la derivación de consultas."
  ],
  "SmartDev AI": [
    "A persistent queue, duplicate detection and audit logs support human handoff. The Docker stack includes MongoDB, PostgreSQL, Redis and a proxy.",
    "Una cola persistente, la detección de duplicados y los registros de auditoría permiten transferir conversaciones a una persona. Docker integra MongoDB, PostgreSQL, Redis y un proxy."
  ],
  "Ouvido de Máquina": [
    "Compare alerts against the same audio signal. This FIAP Global Solution project from the second half of 2026 addresses UN Sustainable Development Goal 9.",
    "Compara las alertas sobre una misma señal de audio. Este proyecto de Global Solution de FIAP del segundo semestre de 2026 se vincula con el ODS 9."
  ],
  "Energy Intelligence AI": [
    "Anomaly alerts are checked against known events. Power forecasts use time-based validation and baseline comparisons. FastAPI and Streamlit share an inference pipeline.",
    "Las alertas se contrastan con eventos conocidos. Los pronósticos de potencia usan validación temporal y modelos de referencia. FastAPI y Streamlit comparten el proceso de inferencia."
  ],
  "SmartPrice AI": [
    "The public ITBI data yielded a mean absolute error of R$212,500 and an R² of 0.7157 on a later test period. The dashboard includes estimates and model diagnostics.",
    "Con datos públicos del ITBI, el error absoluto medio fue de 212.500 reales y el R² de 0,7157 en el período de prueba posterior. El panel incluye estimaciones y diagnósticos del modelo."
  ],
  "FarmTech Solutions — Fase 7": [
    "Tests checked normal and critical readings on EC2, email alert delivery and agreement between the dashboard and the simulator.",
    "Las pruebas verificaron las lecturas normales y críticas en EC2, la recepción de alertas por correo y la coincidencia entre el panel y el simulador."
  ],
  "Visão Computacional — YOLO + CNN": [
    "The custom YOLO model achieved mAP@0.5 of 0.995 and mAP@0.5:0.95 of 0.920. The analysis examines overfitting risks on a small dataset.",
    "El modelo YOLO personalizado alcanzó un mAP@0.5 de 0,995 y un mAP@0.5:0.95 de 0,920. El análisis examina el riesgo de sobreajuste con pocos datos."
  ],
  "AstroMonitor": [
    "Gradient boosting estimates fire risk. Satellite heat maps and NDVI support analysis, validated using 2024 INPE data from the Pantanal.",
    "El modelo de gradient boosting estima el riesgo de incendio. El análisis usa mapas térmicos y NDVI, con validación mediante datos del INPE del Pantanal de 2024."
  ],
  "SafeHarvest AI": [
    "The gradient boosting model reached 97.9% accuracy. A Flask API provides user-specific dashboards and a risk score from 0 to 100 for each machine.",
    "El modelo de gradient boosting alcanzó un 97,9 % de exactitud. Una API de Flask ofrece paneles por perfil y una puntuación de riesgo de 0 a 100 por máquina."
  ],
  "Vitrine": [
    "Checkout rolls back failed transactions. Orders retain a snapshot of prices while carts use current prices. Reports use MongoDB aggregation pipelines.",
    "Si falla el pago, la transacción se revierte. Los pedidos conservan los precios originales y el carrito usa los actuales. Los informes emplean agregaciones de MongoDB."
  ],
  "ImobAI": [
    "Image analysis identifies property features. Users can choose the tone of the generated caption.",
    "El análisis de imágenes identifica características del inmueble. Se puede elegir el tono de la descripción generada."
  ],
  "ObraGest": [
    "The dashboard combines project data using PostgreSQL and Prisma and includes settings and administration views.",
    "El panel integra los datos de los proyectos con PostgreSQL y Prisma e incluye vistas de configuración y administración."
  ],
  "StockManager": [
    "Materials are registered by SKU and location. The dashboard displays stock metrics and alerts, and reports can be exported as CSV files.",
    "Los materiales se registran por SKU y ubicación. El panel muestra indicadores y alertas de inventario, y los informes se exportan en formato CSV."
  ]
}
