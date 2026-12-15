"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {
  ArrowUpRight,

  ChevronLeft,
  ChevronRight,
  Github,
  Link as LinkIcon,
  Sparkles,
  X,
  Building2,
  Boxes,
  Globe,
  ShieldCheck,
  ShoppingBag,
  Music2,
  AudioLines,
  Sprout,
  MapPin,
  Cable,
  Send,
  Gamepad2,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import Image from "next/image"
import { useEffect, useMemo, useState } from "react"
import { createPortal } from "react-dom"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { EmporioDemo } from "@/components/emporio-demo"
import { cvPaths } from "@/lib/nav"
import { SectionHead } from "@/components/section-head"

type Project = {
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

const topics: Record<string, string[]> = {
  "Agentes e IA generativa": ["Empório da Música AI", "SmartDev AI", "ImobAI"],
  "Dados e ML": ["Ouvido de Máquina", "Energy Intelligence AI", "SmartPrice AI", "Visão Computacional — YOLO + CNN", "AstroMonitor", "SafeHarvest AI"],
  "Automação e IoT": ["FarmTech Solutions — Fase 7", "Radar Shopee", "SmartDev AI"],
  "Web e simulação": ["Onde Descartar SP", "Bancada de Comandos", "Brotália", "Vitrine", "ObraGest", "StockManager"],
}

const projects: Project[] = [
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

function RepositoryLink({ project }: { project: Project }) {
  const { github, githubLabel = "GitHub" } = project.links
  if (!github) return null
  return (
    <a href={github} target="_blank" rel="noopener noreferrer"
      aria-label={`${githubLabel} de ${project.title} (nova aba)`}
      className="relative z-10 inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-semibold text-foreground hover:text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary">
      <Github aria-hidden="true" size={16} />
      {githubLabel}
    </a>
  )
}

function projectHash(title: string) {
  const slug = title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")
  return "#projeto-" + slug
}

export function ProjectsSection() {
  const { ref, isVisible } = useScrollAnimation()
  const [filter, setFilter] = useState("Destaques")
  const visibleProjects = projects.filter((project, index) => {
    if (filter === "Destaques") return index < 3
    if (filter === "Todos") return true
    if (filter === "Com GitHub") return Boolean(project.links.github)
    return topics[filter].includes(project.title)
  })
  const [open, setOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [mounted, setMounted] = useState(false)

  const selected = selectedIndex != null ? projects[selectedIndex] : null
  const lightboxImages = useMemo(() => selected?.images ?? [], [selected])

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    function syncProject() {
      const index = projects.findIndex(project => projectHash(project.title) === window.location.hash)
      setSelectedIndex(index < 0 ? null : index)
      setOpen(index >= 0)
      if (window.location.hash === "#demo-emporio") {
        setFilter("Destaques")
        requestAnimationFrame(() => document.getElementById("demo-emporio")?.scrollIntoView({block: "center"}))
      }
      setLightboxOpen(false)
      setLightboxIndex(0)
    }
    syncProject()
    window.addEventListener("hashchange", syncProject)
    return () => window.removeEventListener("hashchange", syncProject)
  }, [])

  const openLightbox = (idx: number) => {
    setLightboxIndex(idx)
    setLightboxOpen(true)
    setOpen(false)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    setOpen(true)
  }

  const canNavigateLightbox = lightboxImages.length > 1
  const nextLightbox = () => {
    if (!canNavigateLightbox) return
    setLightboxIndex((i) => (i + 1) % lightboxImages.length)
  }
  const prevLightbox = () => {
    if (!canNavigateLightbox) return
    setLightboxIndex((i) => (i - 1 + lightboxImages.length) % lightboxImages.length)
  }

  useEffect(() => {
    if (!lightboxOpen) return
    const imagesLength = lightboxImages.length
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox()
        return
      }
      if (imagesLength <= 1) return
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i + 1) % imagesLength)
      if (e.key === "ArrowLeft") setLightboxIndex((i) => (i - 1 + imagesLength) % imagesLength)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [lightboxOpen, lightboxImages.length])

  useEffect(() => {
    if (!lightboxOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [lightboxOpen])

  const lightbox =
    mounted && lightboxOpen && selected
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Visualização ampliada das imagens do projeto ${selected.title}`}
            onClick={closeLightbox}
          >
            <div className="w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-col gap-4 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 text-background">
                  <p className="truncate text-sm font-semibold">{selected.title}</p>
                  <p className="text-xs text-background/70">
                    Imagem {Math.min(lightboxIndex + 1, lightboxImages.length)} / {lightboxImages.length}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {canNavigateLightbox ? (
                    <>
                      <Button variant="secondary" className="h-8 gap-2 px-3 text-xs" onClick={prevLightbox}>
                        <ChevronLeft size={16} />
                        Anterior
                      </Button>
                      <Button variant="secondary" className="h-8 gap-2 px-3 text-xs" onClick={nextLightbox}>
                        Próxima
                        <ChevronRight size={16} />
                      </Button>
                    </>
                  ) : null}
                  <Button variant="secondary" className="h-8 gap-2 px-3 text-xs" onClick={closeLightbox}>
                    <X size={16} />
                    Fechar
                  </Button>
                </div>
              </div>
              <div className="relative h-[78vh] w-full overflow-hidden rounded-xl border border-background/20 bg-foreground/40">
                <Image
                  src={lightboxImages[lightboxIndex] ?? selected.images[0]}
                  alt={`${selected.title} — imagem ${lightboxIndex + 1}`}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>,
          document.body,
        )
      : null

  return (
    <section ref={ref} id="projects" className="relative scroll-mt-20 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div
        className={`mx-auto max-w-6xl space-y-8 transition-all duration-700 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <SectionHead
          index="01"
          label="Projetos"
          title={
            <>
              Explore meus <span className="gradient-text">projetos</span>
            </>
          }
          subtitle="Selecione uma área para conhecer as aplicações, os testes e os resultados."
        />

        <div>
          <div role="group" aria-label="Filtrar projetos" className="flex flex-wrap gap-2">
            {["Destaques", ...Object.keys(topics), "Com GitHub", "Todos"].map(name => (
              <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}
                className="min-h-11 rounded-full border border-border bg-card px-4 text-sm font-medium transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground">
                {name}
              </button>
            ))}
          </div>
          <p role="status" className="mt-4 text-sm text-muted-foreground">{visibleProjects.length} de {projects.length} projetos</p>
        </div>
        {visibleProjects.includes(projects[0]) && <article className="card-surface grid items-center gap-5 p-5 sm:p-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div>
            <p className="eyebrow">{projects[0].category}</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight">{projects[0].title}</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{projects[0].description}</p>
            <p className="mt-4 text-sm font-semibold">32 testes locais · 5 execuções documentadas</p>
            <div className="my-5 flex flex-wrap gap-2">{projects[0].tags.map(tag => <span key={tag} className="chip">{tag}</span>)}</div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a href={projectHash(projects[0].title)} aria-haspopup="dialog" className="btn-ghost">Explorar projeto <ArrowUpRight size={15} /></a>
              <RepositoryLink project={projects[0]} />
            </div>
          </div>
          <EmporioDemo />
        </article>}

        <div className="grid gap-5 sm:grid-cols-2">
          {visibleProjects.slice().filter(project => project !== projects[0]).map(project => {
                const idx = projects.indexOf(project)
                const Icon = project.icon
                const featured = idx < 3
                const recent = !featured
                return (
                  <article key={project.title} className="card-surface card-hover group relative isolate flex min-w-0 flex-col overflow-hidden text-left">
                    {featured && project.images.length > 0 ? (
                      <div className={`relative aspect-[1.95] w-full overflow-hidden border-b border-border bg-muted`}>
                        <Image src={project.images[0]} alt={project.caption ?? `Prévia do projeto ${project.title}`} fill sizes="(min-width: 1024px) 550px, (min-width: 640px) 45vw, 95vw" className="featured-project-image object-cover object-top" />
                      </div>
                    ) : null}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">{project.category}</p>
                      <div className="flex items-center gap-2.5">
                        {featured ? null : <span className={recent ? "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground" : "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary"}><Icon size={16} /></span>}
                        <h3 className={`font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary ${featured || recent ? "text-xl" : "text-base"}`}>{project.title}</h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                      {project.evidence && <p className="mt-3 text-xs font-semibold text-foreground">{project.evidence}</p>}
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-5">{project.tags.slice(0, 3).map((tag) => <span key={tag} className="chip">{tag}</span>)}</div>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <a href={projectHash(project.title)} aria-haspopup="dialog" aria-label={`Explorar projeto ${project.title}`}
                          className="inline-flex min-h-11 after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-primary items-center gap-1 text-sm font-semibold text-primary">Explorar projeto <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
                        {project.links.demo && <a className="relative z-10 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:underline" href={project.links.demo} target="_blank" rel="noopener noreferrer">{project.demoLabel ?? "Abrir aplicação"} <ArrowUpRight size={15}/></a>}
                        <RepositoryLink project={project} />
                      </div>
                    </div>
                  </article>
                )
          })}
        </div>
      </div>

      <Dialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next)
          if (!next) {
            window.history.replaceState(window.history.state, "", "#projects")
            setLightboxOpen(false)
            setSelectedIndex(null)
          }
        }}
      >
        <DialogContent className="w-[95vw] max-h-[90svh] overflow-y-auto overflow-x-hidden rounded-2xl bg-card p-0 sm:max-w-3xl">
          {selected ? (
            <div className={selected.images.length ? "grid lg:grid-cols-2" : ""}>
              {selected.images.length > 0 && (
                <div className="bg-muted/50 p-5 lg:p-6">
                    <Carousel opts={{ loop: true }} className="w-full">
                      <CarouselContent>
                        {selected.images.map((src, i) => (
                          <CarouselItem key={`${src}-${i}`}>
                            <button
                              type="button"
                              className="group/image w-full text-left"
                              onClick={() => openLightbox(i)}
                              aria-label={`Ampliar imagem ${i + 1} do projeto ${selected.title}`}
                            >
                              <AspectRatio ratio={16 / 9} className="cursor-zoom-in overflow-hidden rounded-xl border border-border">
                                <Image
                                  src={src}
                                  alt={selected.caption ?? selected.title}
                                  fill
                                  sizes="(min-width: 1024px) 50vw, 100vw"
                                  className="object-cover transition-transform duration-300 group-hover/image:scale-[1.02]"
                                  priority={i === 0}
                                />
                              </AspectRatio>
                            </button>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious className="left-2 -translate-y-1/2" />
                      <CarouselNext className="right-2 -translate-y-1/2" />
                    </Carousel>
                    {selected.caption && <p className="pt-3 text-sm text-muted-foreground">{selected.caption}</p>}
                    <p className="flex items-center gap-2 pt-3 text-xs text-muted-foreground">
                      <span className="text-accent">›</span> Clique na imagem para ampliar
                    </p>
                </div>
              )}

              <div className="space-y-6 p-5 lg:p-6">
                <DialogHeader>
                  <p className="eyebrow">{selected.category}</p>
                  <DialogTitle className="font-display text-2xl">{selected.title}</DialogTitle>
                  <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                    {selected.longDescription}
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-wrap gap-1.5">
                  {selected.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>

                {selected.contribution && <div className="space-y-2"><h4 className="eyebrow">Minha contribuição</h4><p className="text-sm leading-relaxed">{selected.contribution}</p></div>}
                {selected === projects[0] && (
                  <div className="space-y-2">
                    <h4 className="eyebrow">Avaliação da busca no manual</h4>
                    <p className="text-sm leading-relaxed">Em 20 perguntas rotuladas, a seção esperada apareceu entre as três primeiras em 6 buscas com BM25 e em 15 com MiniLM e pgvector. O experimento mede recuperação de fontes. A qualidade da resposta final exige outra avaliação.</p>
                    <a className="text-sm font-semibold text-primary underline" href="https://github.com/TenorioDevfullStack/emporio-musica-ai/tree/main/evaluation">Conferir perguntas, resultados e decisão técnica</a>
                  </div>
                )}
                <div className="space-y-2">
                  <h4 className="eyebrow">Destaques</h4>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    {selected.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-accent">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  {selected.links.demo ? (
                    <Button asChild className="gap-2 rounded-full text-sm">
                      <a href={selected.links.demo} target="_blank" rel="noopener noreferrer">
                        <LinkIcon size={15} />
                        {selected.demoLabel ?? "Abrir demo"}
                      </a>
                    </Button>
                  ) : null}
                  {selected.links.github ? (
                    <Button variant="outline" asChild className="gap-2 rounded-full text-sm">
                      <a href={selected.links.github} target="_blank" rel="noopener noreferrer">
                        <Github size={15} />
                        {selected.links.githubLabel ?? "Ver código no GitHub"}
                      </a>
                    </Button>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
      {lightbox}
    </section>
  )
}
