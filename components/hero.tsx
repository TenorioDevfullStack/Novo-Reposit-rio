"use client"

import { FlaskConical, ArrowRight, Github, Linkedin } from "lucide-react"
import { ComparacaoBuscas } from "@/components/comparacao-buscas"
import { scrollToSection } from "@/lib/scroll-to-section"

export function Hero() {
  const go = (id: string) => scrollToSection(id, { offset: 80 })

  return (
    <section id="portfolio" className="portfolio-hero relative scroll-mt-20 px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-36 isolate overflow-hidden" onPointerMove={event => {
      if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const rect = event.currentTarget.getBoundingClientRect()
      event.currentTarget.style.setProperty("--spot", `${event.clientX - rect.left}px ${event.clientY - rect.top}px`)
    }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{background: "radial-gradient(300px circle at var(--spot, 72% 42%), rgb(99 102 241 / .13), transparent), radial-gradient(rgb(99 102 241 / .20) 1px, transparent 1px) 0 0 / 22px 22px", maskImage: "linear-gradient(to bottom, transparent, black 24%, black 70%, transparent)"}} />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
        <div className="min-w-0 space-y-7">
          <p className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-emerald-600 ring-4 ring-emerald-500/15" />Aberto a oportunidades em tecnologia</p>
          <h2 className="text-balance text-[2.65rem] font-semibold leading-[1.08] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-[3.65rem]">
            Crio produtos digitais com <span className="text-primary">código, dados e IA.</span>
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Sou Leandro Tenório, graduando em Inteligência Artificial na FIAP. Desenvolvo aplicações web, automações e ferramentas interativas, de um mapa de descarte em São Paulo a um simulador de comandos elétricos.
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => go("projects")} className="btn-primary group">
              Explorar projetos <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a href="/recrutador/ia" className="btn-ghost">Modo Recrutador</a>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/70 pt-5 text-xs font-medium text-muted-foreground">
            <a className="inline-flex min-h-11 items-center gap-2 hover:text-primary" href="https://github.com/TenorioDevfullStack" target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub</a>
            <a className="inline-flex min-h-11 items-center gap-2 hover:text-primary" href="https://linkedin.com/in/leandro-ten%C3%B3rio-088378310/" target="_blank" rel="noopener noreferrer"><Linkedin size={17}/> LinkedIn</a>
            <a href="/blog" className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">Blog</a>
            <a href="#contact" className="inline-flex min-h-11 items-center hover:text-primary">Contato</a>
            <a href="#ai-lab" className="ml-auto inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline"><FlaskConical size={17}/> Abrir AI Lab</a>
          </div>
        </div>
        <ComparacaoBuscas />
      </div>
    </section>
  )
}
