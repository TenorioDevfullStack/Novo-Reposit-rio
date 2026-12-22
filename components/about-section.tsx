"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { BarChart3, Boxes, CheckCircle2, Cpu, GraduationCap } from "lucide-react"

import { SectionHead } from "@/components/section-head"

import { useCopy } from "./languages"

export function AboutSection() {
  const tr = useCopy()
  const capabilities = [
    {
      title: tr("Ciência de dados e aprendizado de máquina", "Data science and machine learning", "Ciencia de datos y aprendizaje automático"),
      icon: BarChart3,
      desc: tr("Exploro, trato e analiso dados para gerar insights e modelos com estatística e Machine Learning.", "I clean and analyze data to identify patterns and build statistical and machine learning models.", "Depuro y analizo datos para identificar patrones y crear modelos estadísticos y de aprendizaje automático."),
      items: [tr("Análise exploratória e preditiva", "Exploratory and predictive analysis", "Análisis exploratorio y predictivo"), tr("Python, R e SQL", "Python, R and SQL", "Python, R y SQL")],
    },
    {
      title: tr("Desenvolvimento de aplicações", "Application development", "Desarrollo de aplicaciones"),
      icon: Boxes,
      desc: tr("Construo aplicações web completas para coleta, integração e visualização de dados.", "I build full-stack web applications to collect, integrate and visualize data.", "Desarrollo aplicaciones web completas para recopilar, integrar y visualizar datos."),
      items: ["Full Stack (React/Next.js, Node.js)", tr("Modelagem e integração de bancos", "Database modeling and integration", "Modelado e integración de bases de datos")],
    },
  ]
  
  const education = [
    {
      title: tr("Tecnólogo em Inteligência Artificial", "Undergraduate degree in Artificial Intelligence", "Carrera de Inteligencia Artificial"),
      institution: "FIAP",
      status: tr("2026 — dez/2027 · em andamento", "2026 – Dec 2027 · in progress", "2026 – dic. de 2027 · en curso"),
      topics: [tr("Machine Learning e Ciência de Dados", "Machine learning and data science", "Aprendizaje automático y ciencia de datos"), tr("IA Generativa e NLP", "Generative AI and natural language processing", "IA generativa y procesamiento del lenguaje natural")],
      icon: GraduationCap,
    },
    {
      title: tr("Desenvolvimento full stack", "Full-stack development", "Desarrollo full stack"),
      institution: "OneBitCode",
      status: tr("concluído", "completed", "finalizado"),
      topics: [tr("Front-end com React/Next.js", "Front-end development with React and Next.js", "Desarrollo front-end con React y Next.js"), tr("Back-end com Node.js", "Back-end development with Node.js", "Desarrollo back-end con Node.js")],
      icon: GraduationCap,
    },
    {
      title: tr("Técnico em Eletrônica", "Technical diploma in electronics", "Técnico en electrónica"),
      institution: "Etec Zona Sul",
      status: "2017 — 2019",
      topics: [tr("Raciocínio lógico e método", "Logical reasoning and systematic problem-solving", "Razonamiento lógico y resolución metódica de problemas"), tr("Atenção a detalhes e qualidade", "Attention to detail and quality", "Atención al detalle y a la calidad")],
      icon: Cpu,
    },
  ]

  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} id="about" className="relative scroll-mt-20 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div
        className={`mx-auto max-w-6xl space-y-8 transition-all duration-700 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <SectionHead index="02" label={tr("Perfil", "Profile", "Perfil")} title={<>{tr("Resumo profissional", "Professional summary", "Perfil profesional")}</>} />

        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              {tr("Estudo Inteligência Artificial na FIAP e venho da liderança de manutenção predial. Essa experiência orienta meus projetos de análise de energia e de triagem de falhas em equipamentos.", "I study Artificial Intelligence at FIAP. Leading a building maintenance team has shaped how I analyze energy use and investigate equipment faults.", "Estudio Inteligencia Artificial en FIAP. Mi experiencia al frente de un equipo de mantenimiento orienta mis proyectos de análisis del consumo energético y detección de fallos en equipos.")}
            </p>
            <p>
              {tr( "Busco uma vaga de ", "I am looking for a role as a ", "Busco oportunidades como ")}<span className="font-medium text-primary">{tr("engenheiro de IA júnior", "junior AI engineer", "ingeniero júnior de IA")}</span>{tr(". Desenvolvo agentes de atendimento, integro APIs e testo como as aplicações respondem quando faltam dados.", ". I build customer service agents, integrate APIs and test how applications respond to missing data.", ". Desarrollo agentes de atención al cliente, integro API y pruebo cómo responden las aplicaciones cuando faltan datos.")}
            </p>
          </div>

          <div className="grid gap-5">
            {capabilities.map((cap) => {
              const Icon = cap.icon
              return (
                <div key={cap.title} className="card-surface card-hover p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Icon size={20} />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-foreground">{cap.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{cap.desc}</p>
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {cap.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>

        <div className="space-y-5">
          <p className="eyebrow">{tr("Formação", "Education", "Formación")}</p>
          <div className="grid gap-5 md:grid-cols-3">
            {education.map((edu) => {
              const Icon = edu.icon
              return (
                <div key={edu.title} className="card-surface card-hover flex h-full flex-col gap-3 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Icon size={20} />
                    </span>
                    <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                      {edu.status}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-display text-base font-semibold leading-snug text-foreground">{edu.title}</h4>
                    <p className="text-sm font-medium text-primary">{edu.institution}</p>
                  </div>
                  <ul className="mt-1 space-y-1.5 text-sm text-muted-foreground">
                    {edu.topics.map((topic) => (
                      <li key={topic} className="flex gap-2">
                        <span className="text-accent">›</span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
