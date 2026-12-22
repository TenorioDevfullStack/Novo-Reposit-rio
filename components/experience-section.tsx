"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { CheckCircle2 } from "lucide-react"

import { SectionHead } from "@/components/section-head"

import { useCopy } from "./languages"

export function ExperienceSection() {
  const tr = useCopy()
  const experiences = [
    {
      role: tr("Transição para dados e IA", "Transition to data and AI", "Transición al área de datos e IA"),
      company: tr("FIAP — Tecnólogo em Inteligência Artificial", "FIAP — Undergraduate degree in Artificial Intelligence", "FIAP — Carrera de Inteligencia Artificial"),
      period: tr("2026 — atual", "2026 – present", "2026 – actualidad"),
      statusText: tr("em formação", "in progress", "en curso"),
      summary:
        tr("Aplico o perfil analítico da área técnica a projetos de dados e IA, com base em Ciência de Dados, estatística, Python e Machine Learning.", "I apply the analytical skills I gained in technical roles to data science and AI projects using statistics, Python and machine learning.", "Aplico las habilidades analíticas que adquirí en el área técnica a proyectos de ciencia de datos e IA con estadística, Python y aprendizaje automático."),
      skills: [
        tr("Análise exploratória e preditiva de dados", "Exploratory and predictive data analysis", "Análisis exploratorio y predictivo de datos"),
        tr("Coleta, integração e tratamento de dados", "Data collection, integration and cleaning", "Recopilación, integración y limpieza de datos"),
        tr("Fundamentos de aprendizado de máquina e projetos práticos", "Machine learning fundamentals and practical projects", "Fundamentos de aprendizaje automático y proyectos prácticos"),
      ],
      tags: [tr("Ciência de Dados", "Data science", "Ciencia de datos"), tr("Machine Learning", "Machine learning", "Aprendizaje automático"), tr("Estatística", "Statistics", "Estadística"), "Python"],
    },
    {
      role: tr("Líder de manutenção", "Maintenance team leader", "Líder del equipo de mantenimiento"),
      company: tr("Quality Air · operação da Galeria Magalu", "Quality Air · Galeria Magalu operations", "Quality Air · Operaciones en Galeria Magalu"),
      period: "São Paulo",
      statusText: tr("experiência", "work experience", "experiencia laboral"),
      summary:
        tr("Coordeno a equipe de manutenção predial e acompanho ordens de serviço, inspeções e materiais. Dessa rotina vieram problemas que explorei no StockManager e no Ouvido de Máquina.", "I lead the building maintenance team and track work orders, inspections and supplies. I explored challenges from this work in StockManager and Ouvido de Máquina.", "Coordino el equipo de mantenimiento de edificios y superviso las órdenes de trabajo, las inspecciones y los materiales. En StockManager y Ouvido de Máquina exploré problemas que surgieron en esta labor."),
      skills: [tr("Distribuição e acompanhamento de ordens de serviço", "Assigning and tracking work orders", "Asignación y seguimiento de órdenes de trabajo"), tr("Organização de materiais, inspeções e relatórios", "Organizing supplies, inspections and reports", "Organización de materiales, inspecciones e informes")],
      tags: [tr("Liderança de equipe", "Team leadership", "Liderazgo de equipos"), tr("Manutenção predial", "Building maintenance", "Mantenimiento de edificios")],
    },
  ]

  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} id="experience" className="relative scroll-mt-20 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div
        className={`mx-auto max-w-6xl space-y-8 transition-all duration-700 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <SectionHead
          index="03"
          label={tr("Trajetória", "Experience", "Trayectoria")}
          title={
            <>
              {tr("Experiência e ", "Experience and ", "Experiencia y ")}<span className="gradient-text">{tr("transição de carreira", "career change", "cambio de carrera")}</span>
            </>
          }
          subtitle={tr("Combino minha experiência em elétrica e eletrônica com os estudos de ciência de dados e aprendizado de máquina na FIAP.", "I combine my background in electrical work and electronics with my studies in data science and machine learning at FIAP.", "Combino mi experiencia en electricidad y electrónica con mis estudios de ciencia de datos y aprendizaje automático en FIAP.")}
        />

        <div className="relative space-y-6 before:absolute before:left-[7px] before:top-2 before:hidden before:h-[calc(100%-1rem)] before:w-px before:bg-border md:before:block md:pl-10">
          {experiences.map((exp) => (
            <div key={exp.role} className="relative">
              <span
                className="absolute -left-10 top-2 hidden h-3.5 w-3.5 rounded-full border-2 border-primary bg-background md:block"
                aria-hidden="true"
              />
              <div className="card-surface card-hover p-5 sm:p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-1.5">
                    <span className="chip">{exp.statusText}</span>
                    <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">{exp.role}</h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                      <span className="font-medium text-primary">{exp.company}</span>
                      <span>· {exp.period}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-5 text-base leading-relaxed text-muted-foreground">{exp.summary}</p>

                <div className="mt-6 space-y-3 border-t border-border pt-6">
                  <h4 className="eyebrow">{tr("Competências", "Skills", "Competencias")}</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {exp.skills.map((item) => (
                      <li key={item} className="flex gap-2">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
