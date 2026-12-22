"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {
  ArrowUpRight,

  ChevronLeft,
  ChevronRight,
  Github,
  Link as LinkIcon,
} from "lucide-react"
import { projects, topics, projectHash, type Project } from "@/lib/portfolio-projects"
import Image from "next/image"
import { useEffect, useMemo, useState } from "react"
import { createPortal } from "react-dom"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { EmporioDemo } from "@/components/emporio-demo"
import { SectionHead } from "@/components/section-head"

const journeys:Record<string,[string,string,string,string]>={
 "Empório da Música AI":["Como responder sobre preços e políticas da loja sem inventar uma oferta?","Pergunta do cliente","Consulta ao catálogo ou ao manual","Resposta com preço ou política"],
 "SmartDev AI":["Como encaminhar um atendimento do WhatsApp para uma pessoa sem perder o histórico?","Mensagem no WhatsApp","Agente em Node.js","Conversa no painel da equipe"],
 "Ouvido de Máquina":["O que o ruído de uma bomba pode revelar sobre seu funcionamento?","Gravação da bomba","Análise do espectrograma","Comparação dos alertas"],
 "Energy Intelligence AI":["Como distinguir um pico esperado de um consumo fora do padrão?","Curvas de carga sintéticas","Previsão e análise de desvios","Comparação com a carga observada"],
 "SmartPrice AI":["Quanto vale um apartamento quando usamos os preços das transações registradas?","Dados públicos de ITBI","Comparação de regressões","Estimativa de preço"],
 "FarmTech Solutions — Fase 7":["Como avisar o produtor quando uma leitura de campo exige atenção?","ESP32 simulado no Wokwi","Serviço em uma instância EC2","Alerta por e-mail via SNS"],
 "Visão Computacional — YOLO + CNN":["Como três modelos distinguem um alicate de uma garrafa?","Imagens rotuladas","Treino e inferência","Comparação dos modelos"],
 "AstroMonitor":["Que regiões merecem atenção diante do risco de queimadas?","Satélite e sensores","Modelo de risco regional","Mapa interativo"],
 "SafeHarvest AI":["Como antecipar o risco de atolamento ou tombamento de máquinas agrícolas?","Condições da operação","Gradient Boosting","Pontuação de risco"],
 "Vitrine":["Como manter o estoque e o pedido consistentes se uma compra falhar?","Carrinho em React","Transação no MongoDB","Pedido confirmado ou reversão"],
 "ImobAI":["Como transformar fotos de um imóvel em um primeiro texto para divulgação?","Fotos e dados do imóvel","Análise com Gemini","Legenda para redes sociais"],
 "ObraGest":["Como acompanhar várias obras sem espalhar as informações entre planilhas?","Registros de cada obra","Organização em PostgreSQL","Painel de acompanhamento"],
 "StockManager":["Como descobrir quem retirou um material e o que ainda há no estoque?","Entradas e retiradas","Histórico da equipe","Alertas e relatórios"],
 "Brotália":["Como fazer o tempo e o clima influenciarem as decisões de quem joga?","Escolhas do jogador","Ciclo diário da fazenda","Colheita e progresso salvo"],
 "Radar Shopee":["Como selecionar ofertas sem repetir envios no canal?","API de afiliados","Seleção e histórico em SQLite","Publicação no Telegram"],
 "Bancada de Comandos":["Como praticar a investigação de falhas sem um painel físico?","Montagem no trilho virtual","Conexões e medições","Diagnóstico do circuito"],
 "Onde Descartar SP":["Onde entregar um material sem correr o risco de perder a viagem?","Material e endereço","Comparação dos Ecopontos","Rota para o destino"]
}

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

export function ProjectsSection() {
  const { ref, isVisible } = useScrollAnimation()
  const [filter, setFilter] = useState("Destaques")
  const visibleProjects = projects.filter((project, index) => {
    if (filter === "Destaques") return index < 3
    if (filter === "Todos") return true
    if (filter === "Com GitHub") return Boolean(project.links.github)
    return topics[filter].includes(project.title)
  })
  const [chapter,setChapter]=useState(0)
  const [open, setOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [mounted, setMounted] = useState(false)

  const selected = selectedIndex != null ? projects[selectedIndex] : null
  const collection=selected&&visibleProjects.includes(selected)&&visibleProjects.length>1?visibleProjects:projects
  const position=selected?collection.indexOf(selected):0
  const story=selected?journeys[selected.title]:null
  function browse(delta:number){
    const target=collection[(position+delta+collection.length)%collection.length]
    window.location.replace(projectHash(target.title))
  }
  const lightboxImages = useMemo(() => selected?.images ?? [], [selected])

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    function syncProject() {
      const index = projects.findIndex(project => projectHash(project.title) === window.location.hash)
      setChapter(0)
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
            <div className="portfolio-actions flex flex-wrap items-center gap-2">
              <a href={projectHash(projects[0].title)} aria-haspopup="dialog" className="btn-ghost">Explorar projeto <ArrowUpRight size={15} /></a>
              <RepositoryLink project={projects[0]} />
            </div>
          </div>
          <EmporioDemo />
        </article>}

        <div className="grid gap-5 sm:grid-cols-2">
          {visibleProjects.filter(project => project !== projects[0]).map(project => {
                const Icon = project.icon
                return (
                  <article key={project.title} className="card-surface card-hover group relative isolate flex min-w-0 flex-col overflow-hidden text-left">
                    {project.images.length > 0 ? (
                      <div className={`relative aspect-[1.95] w-full overflow-hidden border-b border-border bg-muted`}>
                        <Image src={project.images[0]} alt={project.caption ?? `Prévia do projeto ${project.title}`} fill sizes="(min-width: 1024px) 550px, (min-width: 640px) 45vw, 95vw" className="featured-project-image object-cover object-top" />
                      </div>
                    ) : (
                      <div aria-hidden="true" className="project-art relative grid aspect-[1.95] place-items-center overflow-hidden border-b border-border">
                        <span className="relative grid size-20 place-items-center rounded-3xl border border-primary/20 bg-card text-primary shadow-lg">
                          <Icon size={36} strokeWidth={1.6} />
                        </span>
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">{project.category}</p>
                      <div className="flex items-center gap-2.5">
                        <h3 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">{project.title}</h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                      {project.evidence && <p className="mt-3 text-xs font-semibold text-foreground">{project.evidence}</p>}
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-5">{project.tags.slice(0, 3).map((tag) => <span key={tag} className="chip">{tag}</span>)}</div>
                      <div className="portfolio-actions mt-3 flex flex-wrap items-center gap-2">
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
        <DialogContent className="flex w-[95vw] max-w-[95vw] flex-col gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-4xl [&>button]:rounded-full [&>button]:bg-black/60 [&>button]:p-2" style={{height:"min(90dvh,780px)"}}>
        {selected&&<>
          <div key={selected.title} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
            <DialogHeader className="relative isolate gap-3 overflow-hidden px-5 pt-9 pb-6 text-left sm:px-10 sm:pt-12" style={{background:"linear-gradient(90deg,#050c18fa,#050c18a8 70%,#050c1844),linear-gradient(transparent,#101b29),var(--studio-photo,url(/estudio-sp.png)) center 65%/cover"}}>
              <p className="pr-10 font-mono text-[10px] uppercase tracking-[.17em] text-primary">{selected.category}</p>
              <DialogTitle style={{font:"italic 400 clamp(32px,5vw,58px)/1.05 Georgia,serif",letterSpacing:"-.045em",color:"#ffdaa7"}}>{selected.title}</DialogTitle>
              <DialogDescription className="max-w-xl text-base leading-relaxed text-foreground">{story?.[0]??selected.description}</DialogDescription>
              <div className="mt-1 flex flex-wrap gap-2">
              {selected===projects[0]&&<a href="#demo-emporio" className="btn-primary">Testar atendimento ↗</a>}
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
            </DialogHeader>
            <div className="project-chapters sticky top-0 z-20 flex flex-wrap gap-2 border-y border-border bg-[#0c1624]/95 p-2 backdrop-blur sm:px-10">
              {["Solução","Tecnologias","Resultados"].map((label,i)=><button type="button" key={label} aria-pressed={chapter===i} onClick={e=>{setChapter(i);e.currentTarget.parentElement?.parentElement?.scrollTo({top:0})}} className="min-h-12 border-b-2 border-transparent text-xs font-medium text-muted-foreground aria-pressed:border-primary aria-pressed:text-primary sm:text-sm">{label}</button>)}
            </div>
            <div key={chapter} className="animate-fade-in space-y-5 px-5 py-6 leading-relaxed sm:px-10">
              {chapter===0&&<>
                <p>{selected.longDescription}</p>
                {selected.contribution&&<div><p className="mb-2 text-sm font-semibold text-primary">Minha contribuição</p>{selected.contribution}</div>}
                {selected.images.length > 0 && (
                <div className="min-w-0 pt-4">
                    <Carousel opts={{ loop: true }} className="w-full">
                      <CarouselContent>
                        {selected.images.map((src, i) => (
                          <CarouselItem key={`${src}-${i}`}>
                            <button
                              type="button"
                              className="project-preview group/image w-full text-left"
                              onClick={() => openLightbox(i)}
                              aria-label={`Ampliar imagem ${i + 1} do projeto ${selected.title}`}
                            >
                              <AspectRatio ratio={16 / 9} className="cursor-zoom-in overflow-hidden rounded-xl border border-border">
                                <Image
                                  src={src}
                                  alt={selected.caption ?? selected.title}
                                  fill
                                  sizes="(min-width: 1024px) 50vw, 100vw"
                                  className="object-contain transition-transform duration-300 group-hover/image:scale-[1.02]"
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

              
              </>}
              {chapter===1&&<>
                <h3 className="text-2xl">Como funciona</h3>
                <ol className="grid gap-4 sm:grid-cols-3">{story?.slice(1).map((step,i)=><li key={step} className="border-t border-border pt-3"><span className="mb-1 block font-mono text-xs text-primary">0{i+1} · {["Entrada","Processamento","Saída"][i]}</span>{step}</li>)}</ol>
                <div className="flex flex-wrap gap-2">{selected.tags.map(tag=><span className="chip" key={tag}>{tag}</span>)}</div>
              </>}
              {chapter===2&&<>
                {selected.evidence&&<p className="text-lg text-primary">{selected.evidence}</p>}
                {selected === projects[0] && (
                  <div className="space-y-2">
                    <h4 className="eyebrow">Avaliação da busca no manual</h4>
                    <p className="text-sm leading-relaxed">Em 20 perguntas rotuladas, a seção esperada apareceu entre as três primeiras em 6 buscas com BM25 e em 15 com MiniLM e pgvector. O experimento mede recuperação de fontes. A qualidade da resposta final exige outra avaliação.</p>
                    <a className="text-sm font-semibold text-primary underline" href="https://github.com/TenorioDevfullStack/emporio-musica-ai/tree/main/evaluation">Conferir perguntas, resultados e decisão técnica</a>
                  </div>
                )}
                
                <ul>{selected.highlights.map(item=><li className="border-t border-border py-3" key={item}>{item}</li>)}</ul>
              </>}
            </div>
          </div>
          <nav aria-label="Navegar entre projetos" className="flex flex-wrap gap-1 shrink-0 items-center justify-between border-t border-border bg-[#080f1a] px-4 py-2 text-sm text-primary sm:px-9">
            <button type="button" className="flex min-h-11 items-center" onClick={()=>browse(-1)}><ChevronLeft size={17}/>Anterior</button>
            <span aria-live="polite" className="font-mono text-xs">{position+1} / {collection.length}</span>
            <button type="button" className="flex min-h-11 items-center" onClick={()=>browse(1)}>Próximo<ChevronRight size={17}/></button>
          </nav>
        </>}
        </DialogContent>
      </Dialog>
      {lightbox}
    </section>
  )
}