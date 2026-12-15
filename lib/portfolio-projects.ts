import { Sparkles, Building2, Boxes, Globe, ShieldCheck, ShoppingBag, Music2, AudioLines, Sprout, MapPin, Cable, Send, Gamepad2, type LucideIcon } from "lucide-react"

export type Project = {
  title: string
  evidence?: string
  contribution?: string
  caption?: string
  category: string
  description: string
  longDescription: string
  tags: string[]
  icon: LucideIcon
  highlights: string[]
  demoLabel?: string
  links: { demo?: string; github?: string; githubLabel?: string }
  images: string[]
}

const recentProjects: Project[] = [
  {
    title: "Onde Descartar SP",
    category: "Utilidade pública · São Paulo",
    description: "Quem precisa descartar um sofá ou retirar entulho pode conferir o que cada Ecoponto aceita, comparar locais próximos e traçar uma rota.",
    longDescription: "O guia reúne os dados municipais de descarte em um mapa com filtros por material e região. A busca por endereço também orienta quem procura coleta seletiva, Cata-Bagulho ou uma alternativa de doação.",
    tags: ["JavaScript", "PWA", "Geolocalização"],
    icon: MapPin,
    evidence: "130 Ecopontos · 261 páginas disponíveis offline",
    highlights: [
      "A calculadora estima o volume de entulho a partir das medidas da pilha.",
      "A comparação mostra os materiais aceitos antes de o usuário sair de casa.",
      "O guia mantém páginas disponíveis sem internet após a sincronização. O mapa e as rotas dependem de conexão.",
    ],
    links: { demo: "https://descartar.smartdevai.com.br/" },
    demoLabel: "Consultar o guia",
    images: [],
  },
  {
    title: "Bancada de Comandos",
    category: "Educação · Simulação elétrica",
    description: "Simulador para praticar a montagem de um painel elétrico. O aluno posiciona componentes no trilho DIN, liga os fios e confere cada conexão.",
    longDescription: "A bancada virtual leva para o navegador uma rotina da manutenção elétrica. O aluno alterna entre os circuitos de comando e potência e usa as medições para investigar por que uma montagem não passou na avaliação.",
    tags: ["Simulação", "Comandos elétricos", "Diagnóstico"],
    icon: Cable,
    evidence: "5 exercícios · Acesso com login do ChatGPT",
    highlights: [
      "A sequência vai da alimentação trifásica à partida direta com selo.",
      "A avaliação verifica as ligações borne a borne e libera a próxima etapa após a aprovação.",
      "O aluno pode mover os componentes e testar o circuito com uma fonte virtual de 24 Vcc.",
    ],
    links: { demo: "https://bancada.smartdevai.com.br/" },
    demoLabel: "Abrir bancada · Requer login",
    images: [],
  },
  {
    title: "Radar Shopee",
    category: "Automação · Comércio eletrônico",
    description: "Bot em Python que consulta ofertas da Shopee, seleciona produtos de diferentes categorias e publica no Telegram com links de afiliado.",
    longDescription: "O bot automatiza a seleção de produtos e a montagem das mensagens. O histórico em SQLite permite consultar os envios anteriores e controlar a frequência de publicação no canal.",
    tags: ["Python", "SQLite", "Telegram Bot API"],
    icon: Send,
    evidence: "Publicação testada em canal real · Até 3 envios em 24 h",
    highlights: [
      "Consulta programada de ofertas pela API de afiliados da Shopee.",
      "Geração de links com Sub ID para identificar a origem dos acessos.",
      "Registro local dos envios e controle do limite antes de cada publicação.",
    ],
    links: {},
    images: [],
  },
  {
    title: "Brotália",
    category: "Jogos · Pixel art",
    description: "Jogo de fazenda em 2D no navegador. O jogador divide o dia entre cuidar da plantação, vender a colheita e conhecer os moradores da Vila Aurora.",
    longDescription: "O relógio do jogo coordena a rotina da vila, a abertura do armazém e o ciclo das plantações. Ao dormir, o jogador recupera energia e descobre o resultado das decisões do dia anterior.",
    tags: ["JavaScript", "Vite", "Node.js"],
    icon: Gamepad2,
    evidence: "Progresso salvo no navegador a cada 30 segundos",
    highlights: [
      "O clima interfere na rega e no crescimento das plantas.",
      "Quatro moradores seguem rotinas próprias ao longo do dia.",
      "O salvamento local preserva a fazenda entre sessões.",
      "A arte usa o pacote Sunnyside World, de Daniel Diggle.",
    ],
    links: { demo: "https://pixelterra.onrender.com/" },
    demoLabel: "Jogar Brotália",
    images: [],
  },
]

export const topics: Record<string, string[]> = {
  "Agentes e IA generativa": ["Empório da Música AI", "SmartDev AI", "ImobAI"],
  "Dados e ML": ["Ouvido de Máquina", "Energy Intelligence AI", "SmartPrice AI", "Visão Computacional — YOLO + CNN", "AstroMonitor", "SafeHarvest AI"],
  "Automação e IoT": ["FarmTech Solutions — Fase 7", "Radar Shopee", "SmartDev AI"],
  "Web e simulação": ["Onde Descartar SP", "Bancada de Comandos", "Brotália", "Vitrine", "ObraGest", "StockManager"],
}

export const projects: Project[] = [
  {
    title: "Empório da Música AI",
    category: "IA generativa · Atendimento",
    description: "Agente que consulta ofertas em SQLite e recupera trechos do manual da loja para responder com preço, disponibilidade e fontes.",
    longDescription: "Protótipo de atendimento em Python. O modelo escolhe uma ferramenta pela API da Groq. O aplicativo valida os argumentos, calcula os preços em centavos e busca as políticas do PDF por seção com BM25. A resposta registra as ferramentas utilizadas, as fontes e o consumo de tokens.",
    tags: ["Python", "Groq", "RAG com BM25", "SQLite"],
    icon: Music2,
    evidence: "5 execuções documentadas com a API da Groq",
    highlights: [
      "Regras de desconto verificadas em código sobre um catálogo estático.",
      "Recuperação textual de políticas com seção e página do manual.",
      "Testes de argumentos inválidos, chamadas de ferramentas e encaminhamento de exceções.",
    ],
    links: { github: "https://github.com/TenorioDevfullStack/emporio-musica-ai" },
    images: [],
  },
  {
    title: "SmartDev AI",
    evidence: "Do atendimento automático à transferência para uma pessoa",
    category: "Agentes de IA · Automação",
    description:
      "Agente de IA para atendimento via WhatsApp, com painel operacional, histórico, handoff humano e infraestrutura containerizada.",
    longDescription:
      "Solução de atendimento com IA integrada ao WhatsApp. O projeto inclui agente em Node.js/TypeScript, painel para acompanhamento das conversas, transferência entre IA e atendimento humano, persistência em MongoDB, autenticação individual, auditoria, fila persistente, observabilidade e infraestrutura com Docker, PostgreSQL, Redis, Caddy e Cloudflare Tunnel.",
    tags: ["TypeScript", "Node.js", "LLM", "WhatsApp", "Docker", "MongoDB", "PostgreSQL", "Redis"],
    icon: Sparkles,
    highlights: [
      "Atendimento com IA e handoff humano pelo painel",
      "Fila persistente, deduplicação e trilha de auditoria",
      "Infraestrutura Docker com MongoDB, PostgreSQL, Redis e proxy",
    ],
    links: {
      demo: "https://agente.smartdevai.com.br/",
      github: "https://github.com/TenorioDevfullStack/Agente-SmartDev-AI",
    },
    images: ["/images/projects/smartdev.webp"],
  },
  {
    title: "Ouvido de Máquina",
    category: "FIAP · Projeto em equipe",
    description: "Protótipo de triagem acústica de bombas de água. A equipe compara dois métodos de detecção de desvios em gravações da base DCASE/MIMII.",
    longDescription: "A aplicação permite ouvir uma amostra, inspecionar seu espectrograma e comparar os alertas dos dois métodos. O estudo usa gravações de referência para investigar desvios acústicos. A aplicação em instalações prediais requer validação em campo.",
    tags: ["Análise de áudio", "Espectrogramas", "Detecção de anomalias"],
    icon: AudioLines,
    highlights: ["Visualização do sinal e comparação de alertas para a mesma gravação.", "Global Solution 2026.2 da FIAP, ligada ao ODS 9."],
    contribution: "Acompanhei todas as etapas do projeto e decidi com a equipe o que seria implementado. Propus comparar duas bombas para verificar se o resultado observado na primeira se repetia na segunda.",
    caption: "A referência de amplitude detectou 96 de 143 anomalias na bomba 00 e 61 de 111 na bomba 02. O Isolation Forest detectou 63 e 29, respectivamente.",
    links: {},
    images: ["/images/projects/ouvido.webp"],
  },
  ...recentProjects,
  {
    title: "Energy Intelligence AI",
    evidence: "Carga observada × prevista · dados sintéticos",
    category: "Data Science · Machine Learning · Energia",
    description:
      "Plataforma de análise inteligente de dados elétricos para detectar anomalias, prever carga e transformar medições em eventos operacionais.",
    longDescription:
      "Projeto de portfólio com dados sintéticos, sem validação em instalações reais, que conecta conhecimento de instalações elétricas com Data Science e Machine Learning. O pipeline analisa curvas de carga, cria features temporais, detecta comportamentos fora do padrão com Isolation Forest, compara modelos de forecasting com baselines e disponibiliza inferência por API e dashboard. A evolução atual inclui calibração de threshold e agrupamento de pontos anômalos em eventos operacionais.",
    tags: ["Python", "Pandas", "Scikit-learn", "Isolation Forest", "Forecasting", "FastAPI", "Streamlit", "Plotly"],
    icon: Sparkles,
    highlights: [
      "Detecção de anomalias com contexto temporal e validação por ground truth",
      "Forecast de potência com validação temporal e comparação contra baselines",
      "API FastAPI, dashboard Streamlit e pipeline reutilizável de inferência",
    ],
    links: {
      demo: "https://energy-intelligence-leandro.streamlit.app",
      github: "https://github.com/TenorioDevfullStack/energy-intelligence-ai",
    },
    images: ["/images/projects/energy.webp"],
  },
  {
    title: "SmartPrice AI",
    evidence: "63.164 transações de apartamentos em São Paulo",
    category: "Data Science · Mercado Imobiliário",
    description:
      "Análise de transações imobiliárias de São Paulo e estimativa experimental de preços com validação temporal e Machine Learning.",
    longDescription:
      "Projeto de Data Science aplicado ao mercado imobiliário de São Paulo com dados públicos de ITBI. O pipeline preserva a exploração anterior, valida os dados, compara baselines e modelos de regressão com split temporal, diagnostica erros por faixa de preço e disponibiliza um estimador experimental em Streamlit. O modelo final usa HistGradientBoosting com transformação logarítmica do alvo e mantém explícitas as limitações na cauda de imóveis de alto valor.",
    tags: ["Python", "Pandas", "Scikit-learn", "HistGradientBoosting", "Data Science", "Streamlit", "Plotly"],
    icon: Building2,
    highlights: [
      "63.164 transações de apartamentos analisadas com dados públicos de ITBI",
      "MAE de R$ 212,5 mil e R² de 0,7157 no holdout temporal",
      "Dashboard público com análise de mercado, estimador e diagnóstico do modelo",
    ],
    links: {
      demo: "https://smartprice-ai-leandro.streamlit.app",
    },
    images: ["/images/projects/price.webp"],
  },
  {
    title: "FarmTech Solutions — Fase 7",
    category: "FIAP · IoT e cloud",
    description: "Uma leitura de sensor simulada no Wokwi chega à AWS EC2 e pode disparar um alerta por e-mail via SNS.",
    longDescription: "O protótipo integra a captura simulada de dados com um serviço na EC2 e uma dashboard. A demonstração documenta o recebimento das leituras e o envio de um alerta ao detectar uma condição crítica.",
    tags: ["ESP32 / Wokwi", "AWS EC2", "Amazon SNS", "Python"],
    icon: Sprout,
    highlights: ["Ingestão de leituras normais e críticas na EC2.", "Confirmação do recebimento de alerta por e-mail.", "Conferência da leitura enviada pelo simulador na dashboard."],
    links: {},
    images: [],
  },
  {
    title: "Visão Computacional — YOLO + CNN",
    category: "FIAP · Visão Computacional",
    description:
      "Estudo comparativo entre YOLO customizado, YOLO pré-treinado e CNN treinada do zero para reconhecimento de objetos.",
    longDescription:
      "Projeto acadêmico da FIAP que compara três abordagens de visão computacional usando as classes alicate e garrafa: YOLO customizado, YOLO tradicional pré-treinado e uma CNN treinada do zero. O trabalho avalia precisão, recall, mAP, tempo de inferência, limitações do dataset e sinais de overfitting, destacando a importância da adaptação do modelo ao domínio.",
    tags: ["YOLO", "CNN", "Python", "Deep Learning", "Computer Vision", "FIAP"],
    icon: Globe,
    highlights: [
      "YOLO customizado com mAP@0.5 de 0,995 e mAP@0.5:0.95 de 0,920",
      "Comparação prática entre detecção customizada, modelo genérico e classificação CNN",
      "Análise crítica de overfitting e das limitações de um dataset reduzido",
    ],
    links: { github: "https://github.com/TenorioDevfullStack/fiap-fase6-visao-computacional" },
    images: [],
  },
  {
    title: "AstroMonitor",
    category: "Global Solution 2026.1 — FIAP",
    description:
      "Plataforma de monitoramento ambiental satelital com dados, Machine Learning e visão computacional para previsão de risco de incêndios.",
    longDescription:
      "Prova de conceito da Global Solution da FIAP: monitoramento ambiental que cruza dados de satélite e sensores para prever risco de queimadas por região, com mapa de risco interativo, predições por Machine Learning e validação com dados reais do INPE (backtest do Pantanal 2024).",
    tags: ["Python", "Machine Learning", "Scikit-learn", "Visão Computacional", "PostgreSQL", "Supabase", "IA"],
    icon: Globe,
    highlights: [
      "Predição de risco de incêndio com GradientBoosting",
      "Visão computacional: NDVI e mapa de calor por satélite",
      "Validação com dados reais do INPE (Pantanal 2024)",
    ],
    links: { demo: "https://astromonitor-dfjfv9n7qxdqca9v4ecrdo.streamlit.app/", github: "https://github.com/TenorioDevfullStack/AstroMonitor" },
    images: [
      "/imagens/astro-monitor/print-astro-monitor01.webp",
      "/imagens/astro-monitor/print-astro-monitor02.webp",
      "/imagens/astro-monitor/print-astro-monitor03.webp",
      "/imagens/astro-monitor/print-astro-monitor04.webp",
      "/imagens/astro-monitor/print-astro-monitor05.webp",
      "/imagens/astro-monitor/print-astro-monitor06.webp",
      "/imagens/astro-monitor/print-astro-monitor07.webp",
      "/imagens/astro-monitor/print-astro-monitor08.webp",
      "/imagens/astro-monitor/print-astro-monitor09.webp",
      "/imagens/astro-monitor/print-astro-monitor10.webp",
    ],
  },
  {
    title: "SafeHarvest AI",
    category: "Challenge Sompo Seguros — FIAP",
    description:
      "Sistema preditivo de risco operacional e ambiental para equipamentos agrícolas, desenvolvido para o Challenge Sompo Seguros.",
    longDescription:
      "Solução de dados e IA para o Challenge Sompo Seguros (FIAP 2026) que prevê riscos como atolamento e tombamento em operações agrícolas. Um modelo Gradient Boosting (acurácia 97,9%) gera um score de risco por equipamento, servido por uma API REST em Flask com dashboards por perfil de usuário.",
    tags: ["Python", "Machine Learning", "Gradient Boosting", "Scikit-learn", "Flask", "JWT", "SQL"],
    icon: ShieldCheck,
    highlights: [
      "Modelo Gradient Boosting com acurácia de 97,9%",
      "Score de risco (0–100) por equipamento",
      "API Flask com dashboards por perfil de usuário",
    ],
    links: {},
    images: [
      "/imagens/safe-harvest/print-safe-harvest01.webp",
      "/imagens/safe-harvest/tela-operador.webp",
      "/imagens/safe-harvest/tela-gestor01.webp",
      "/imagens/safe-harvest/tela-gestor02.webp",
      "/imagens/safe-harvest/tela-analista-sompo01.webp",
      "/imagens/safe-harvest/tela-analista-sompo02.webp",
    ],
  },
  {
    title: "Vitrine",
    category: "Aplicação Full Stack",
    description:
      "E-commerce full-stack com foco em MongoDB avançado: schema flexível por categoria, aggregation pipelines e checkout com transação multi-documento.",
    longDescription:
      "Loja virtual completa (Express + Mongoose no back-end, React + Vite no front-end) construída para demonstrar modelagem avançada de MongoDB: produtos com atributos flexíveis por categoria, decisão consciente de embedding vs referencing (o pedido congela um snapshot dos preços; o carrinho referencia o preço vivo), relatórios com aggregation pipelines, índices justificados e transação multi-documento no checkout. Inclui autenticação JWT com papéis admin/cliente, documentação Swagger e testes com MongoDB em memória.",
    tags: ["MongoDB", "TypeScript", "React", "Node.js", "Express", "Mongoose", "Tailwind CSS", "JWT", "Swagger"],
    icon: ShoppingBag,
    highlights: [
      "Checkout atômico com transação multi-documento e rollback",
      "Embedding vs referencing: pedido com snapshot imutável, carrinho com preço vivo",
      "Relatórios com aggregation pipelines ($group, $lookup, $unwind)",
    ],
    links: { github: "https://github.com/TenorioDevfullStack/vitrine-ecommerce" },
    images: [
      "/imagens/vitrine/print-catalogo.png",
      "/imagens/vitrine/print-produto.png",
      "/imagens/vitrine/print-carrinho.png",
      "/imagens/vitrine/print-pedido-confirmado.png",
      "/imagens/vitrine/print-meus-pedidos.png",
      "/imagens/vitrine/print-admin.png",
    ],
  },
  {
    title: "ImobAI",
    category: "Projeto de IA",
    description: "Aplicação que gera legendas de marketing automáticas a partir de fotos de imóveis usando IA Gemini.",
    longDescription:
      "O ImobAI permite subir fotos de imóveis e, com poucos dados básicos, a IA gera legendas persuasivas e otimizadas para redes sociais — explorando análise de imagem (visão computacional) e geração de texto com IA.",
    tags: ["Next.js", "Gemini AI", "TypeScript", "Tailwind CSS"],
    icon: Sparkles,
    highlights: ["Geração de legendas por IA", "Análise de imagem (visão computacional)", "Vários tons de voz selecionáveis"],
    links: { demo: "/imobai" },
    images: ["/imagens/imobai/Sem título.png"],
  },
  {
    title: "ObraGest",
    category: "Aplicação Full Stack",
    description: "Sistema para gestão de obras e projetos, com dashboards e módulos de controle de rotinas.",
    longDescription:
      "Aplicação Full Stack para organização e acompanhamento de obras, centralizando informações e fluxos. Envolve modelagem e integração de banco de dados, dashboards e áreas administrativas.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Docker", "Vercel"],
    icon: Building2,
    highlights: ["Dashboard e visão geral", "Modelagem e integração de dados (PostgreSQL/Prisma)", "Configurações e áreas administrativas"],
    links: { demo: "https://obragest.online", github: "https://github.com/TenorioDevfullStack/ObraGest", githubLabel: "GitHub · Site de apresentação" },
    images: [
      "/imagens/obragest/dashboard.png",
      "/imagens/obragest/projetos.png",
      "/imagens/obragest/organizacao.png",
      "/imagens/obragest/orcamentos.png",
      "/imagens/obragest/financas.png",
      "/imagens/obragest/config.png",
    ],
  },
  {
    title: "StockManager",
    category: "Aplicação de dados",
    description:
      "Sistema de controle e gerenciamento de estoque para equipes de manutenção, com foco em organização e rastreabilidade dos dados.",
    longDescription:
      "Sistema de controle de estoque para equipes de manutenção. Centraliza materiais, movimentações de entrada e retirada e equipe, com dashboard de métricas, alertas de estoque e exportação de relatórios em CSV.",
    tags: ["JavaScript", "Estoque", "Dashboard", "Relatórios CSV", "Rastreabilidade"],
    icon: Boxes,
    highlights: [
      "Dashboard com métricas e alertas de estoque",
      "Cadastro de materiais com SKU e localização",
      "Relatórios e exportação de dados em CSV",
    ],
    links: { demo: "https://stock-manager-two-iota.vercel.app/", github: "https://github.com/TenorioDevfullStack/StockManager" },
    images: [
      "/imagens/stock-manager/print-dashboard.webp",
      "/imagens/stock-manager/print-materiais.webp",
      "/imagens/stock-manager/print-movimentacoes.webp",
      "/imagens/stock-manager/print-equipe.webp",
      "/imagens/stock-manager/print-docs.webp",
      "/imagens/stock-manager/print-relatorios.webp",
    ],
  },
]

export function projectHash(title: string) {
  const slug = title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")
  return "#projeto-" + slug
}

