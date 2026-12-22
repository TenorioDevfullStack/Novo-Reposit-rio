"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Download, ExternalLink, FileText, FileType2 } from "lucide-react"

import { SectionHead } from "@/components/section-head"
import { cvPaths } from "@/lib/nav"

import { useCopy } from "./languages"

export function CvSection() {
  const tr = useCopy()
  const manifest = [
    tr("Agentes de atendimento com Python e TypeScript", "Customer service agents built with Python and TypeScript", "Agentes de atención al cliente con Python y TypeScript"),
    tr("Formação em Inteligência Artificial na FIAP", "Artificial Intelligence studies at FIAP", "Formación en Inteligencia Artificial en FIAP"),
    tr("Empório da Música AI, SmartDev AI e Ouvido de Máquina", "Empório da Música AI, SmartDev AI and Ouvido de Máquina", "Empório da Música AI, SmartDev AI y Ouvido de Máquina"),
    tr("Liderança de equipe e manutenção predial", "Team leadership and building maintenance", "Liderazgo de equipos y mantenimiento de edificios"),
  ]

  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} id="cv" className="relative scroll-mt-20 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div
        className={`mx-auto max-w-6xl space-y-8 transition-all duration-700 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <SectionHead
          index="05"
          label={tr("Currículo", "CV", "CV")}
          title={<>{tr("Baixe meu currículo", "Download my CV", "Descarga mi CV")}</>}
          subtitle={tr("Projetos, formação e experiência em uma página.", "Projects, education and experience on one page. The files are in Portuguese.", "Proyectos, formación y experiencia en una página. Los archivos están en portugués.")}
        />

        <div className="card-surface overflow-hidden">
          <div className="grid gap-6 p-6 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                  <FileText size={22} />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-foreground">CV — Leandro Tenório</p>
                  <p className="text-sm text-primary">{tr("Engenheiro de IA júnior", "Junior AI Engineer", "Ingeniero júnior de IA")}</p>
                </div>
              </div>

              <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                {manifest.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-accent">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 lg:w-64">
              <a href={cvPaths.pdf} download className="btn-primary">
                <Download size={16} />
                {tr("Baixar PDF", "Download PDF", "Descargar PDF")}
              </a>
              <a href={cvPaths.docx} download className="btn-accent">
                <FileType2 size={16} />
                {tr("Baixar Word", "Download Word file", "Descargar en Word")}
              </a>
              <a
                href={cvPaths.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <ExternalLink size={15} />
                {tr("Visualizar", "Preview", "Vista previa")}
              </a>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border px-6 py-4 text-sm">
            <span>{tr("Currículo para vagas na área de dados", "CV for data roles", "CV para puestos en el área de datos")}</span>
            <a href={cvPaths.dataPdf} download className="text-primary underline">{tr("Currículo de dados (PDF)", "Data CV (PDF)", "CV de datos (PDF)")}</a>
            <a href={cvPaths.dataDocx} download className="text-primary underline">{tr("Currículo de dados (Word)", "Data CV (Word)", "CV de datos (Word)")}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
