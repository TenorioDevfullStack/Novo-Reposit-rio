import {Studio} from "@/components/studio"
import { Languages } from "@/components/languages"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, Github, FileText, Mail, BriefcaseBusiness } from "lucide-react"
import { projects, projectHash } from "@/lib/portfolio-projects"
import { contactInfo, cvPaths } from "@/lib/nav"

const roles = [
  {
    area:"ia", name:"Engenharia de IA",
    focus:"Agentes de atendimento e avaliação de modelos",
    experience:"Na graduação em IA na FIAP, trouxe para o projeto Ouvido de Máquina uma questão da manutenção predial. Como identificar falhas em bombas pelo som? Propus comparar duas bombas para investigar se os resultados se repetiam.",
    skills:["Python","RAG","APIs","TypeScript","Machine Learning"],
    picks:[
      ["Empório da Música AI","Em 20 perguntas, a busca com MiniLM e pgvector encontrou a seção esperada entre os três primeiros resultados em 15 casos. O BM25 acertou 6."],
      ["SmartDev AI","O agente atende pelo WhatsApp e permite que uma pessoa assuma a conversa com acesso ao histórico."],
      ["Ouvido de Máquina","A equipe comparou um método baseado em amplitude com Isolation Forest em gravações de bombas de água."]
    ]
  },
  {
    area:"dados",name:"Ciência de Dados",
    focus:"Previsão, validação e detecção de anomalias",
    experience:"Como líder de manutenção na Galeria Magalu, acompanho inspeções e ordens de serviço. Essa experiência orienta os problemas que estudo na FIAP, como avaliar alertas de falha e interpretar medições de equipamentos.",
    skills:["Python","pandas","SQL","scikit-learn","Validação temporal"],
    picks:[
      ["SmartPrice AI","O estudo usa 63.164 transações de apartamentos em São Paulo e separa os dados por período para avaliar estimativas de preço."],
      ["Energy Intelligence AI","Com dados sintéticos, a aplicação compara carga elétrica observada e prevista para sinalizar desvios."],
      ["Ouvido de Máquina","Na bomba 02, o método de amplitude detectou 61 de 111 anomalias. O Isolation Forest identificou 29. O estudo permite comparar as limitações dos métodos."]
    ]
  },
  {
    area:"full-stack",name:"Full Stack",
    focus:"Aplicações web, bancos de dados e integrações",
    experience:"Concluí a formação Full Stack da OneBitCode. A rotina de controle de materiais e inspeções na liderança de manutenção inspirou o StockManager, projeto de organização e rastreabilidade de estoque.",
    skills:["React","TypeScript","Next.js","Node.js","MongoDB","PostgreSQL"],
    picks:[
      ["Vitrine","O checkout usa uma transação com vários documentos no MongoDB. O catálogo permite atributos diferentes para cada categoria."],
      ["ObraGest","Painéis e módulos de acompanhamento reúnem projetos, orçamento e rotina de obras em uma aplicação Next.js com PostgreSQL."],
      ["StockManager","O painel organiza movimentações de estoque e gera relatórios em CSV para equipes de manutenção."]
    ]
  }
]

type Props={params:Promise<{area:string}>}
export function generateStaticParams(){return roles.map(({area})=>({area}))}
async function selected({params}:Props){
  const {area}=await params
  return roles.find(item=>item.area===area)??notFound()
}
export async function generateMetadata(props:Props){
  const role=await selected(props)
  return {title:role.name+" | Leandro Tenório",description:role.focus}
}

export default async function Recruiter(props:Props){
  const role=await selected(props)
  return <Studio room="recruit" label="Recrutadores"><div className="mx-auto max-w-6xl px-4 pb-32 pt-7 sm:px-8">
    <header className="flex flex-wrap items-center justify-between gap-4">
      <Link href="/#portfolio" className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary"><ArrowLeft size={17}/>Portfólio completo</Link>
      <div className="eyebrow"><BriefcaseBusiness size={15}/>Modo Recrutador</div>
      <Languages/>
    </header>
    <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
      <div><h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Leandro Tenório</h1>
      <p className="mt-2 text-sm text-muted-foreground">São Paulo, SP · Graduando em Inteligência Artificial na FIAP</p></div>
      <a className="btn-primary" href={"mailto:"+contactInfo.email+"?subject="+encodeURIComponent("Oportunidade em "+role.name)}><Mail size={16}/>Entrar em contato</a>
    </div>
    <nav aria-label="Área da vaga" className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
      {roles.map(r=><Link key={r.area} href={"/recrutador/"+r.area} aria-current={r.area===role.area?"page":undefined} className={r.area===role.area?"btn-primary":"btn-ghost"}>{r.name}</Link>)}
    </nav>
    <section className="card-surface mt-5 grid gap-6 bg-gradient-to-br from-primary/10 to-card p-6 sm:p-8 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{role.focus}</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{role.experience}</p>
        <div className="mt-5 flex flex-wrap gap-2">{role.skills.map(s=><span className="chip" key={s}>{s}</span>)}</div>
      </div>
      <div className="flex flex-col justify-center gap-3 lg:border-l lg:border-border lg:pl-7">
        <h3 id="cv" className="text-sm font-semibold">{role.area==="full-stack"?"Currículos disponíveis":"Currículo para a vaga"}</h3>
        {role.area!=="dados"&&<a className="btn-ghost" href={cvPaths.pdf} target="_blank" rel="noopener noreferrer"><FileText size={16}/>Engenharia de IA · PDF</a>}
        {role.area!=="ia"&&<a className="btn-ghost" href={cvPaths.dataPdf} target="_blank" rel="noopener noreferrer"><FileText size={16}/>Dados · PDF</a>}
        <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">LinkedIn <ArrowUpRight size={16}/></a>
      </div>
    </section>
    <h2 className="mb-5 mt-10 text-2xl font-semibold tracking-tight">Projetos para {role.name}</h2>
    <div className="recruit-projects grid gap-4">
      {role.picks.map(([title,summary])=>{
        const p=projects.find(item=>item.title===title)
        if(!p)throw new Error("Projeto ausente "+title)
        const Icon=p.icon
        return <article className="card-surface flex flex-col p-5" key={title}>
          <div className="flex items-center gap-3"><span className="rounded-xl bg-secondary p-3 text-primary"><Icon size={20}/></span><h3 className="text-lg font-semibold">{title}</h3></div>
          <p className="my-4 text-sm leading-relaxed text-muted-foreground">{summary}</p>
          {p.contribution&&<details className="mb-4 text-sm"><summary className="cursor-pointer font-medium text-primary">Minha contribuição na equipe</summary><p className="mt-2 leading-relaxed">{p.contribution}</p></details>}
          <div className="mt-auto flex flex-wrap gap-1.5">{p.tags.slice(0,3).map(t=><span key={t} className="chip">{t}</span>)}</div>
          <div className="portfolio-actions mt-4 flex flex-wrap gap-2 border-t border-border pt-4 text-sm font-semibold text-primary">
            <a className="inline-flex items-center gap-1 hover:underline" href={"/"+projectHash(title)} aria-label={"Detalhes de "+title}>Detalhes <ArrowUpRight size={15}/></a>
            {p.links.github&&<a className="inline-flex items-center gap-1 hover:underline" href={p.links.github} target="_blank" rel="noopener noreferrer"><Github size={15}/>{p.links.githubLabel??"GitHub"}</a>}
            {p.links.demo&&<a className="hover:underline" href={p.links.demo} target="_blank" rel="noopener noreferrer">Abrir aplicação ↗</a>}
          </div>
        </article>
      })}
    </div>
  </div></Studio>
}