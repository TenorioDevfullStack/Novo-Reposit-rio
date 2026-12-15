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
