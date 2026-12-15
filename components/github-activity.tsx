"use client"

import { useCopy } from "./languages"
import { useEffect,useState } from "react"
import { GitCommitHorizontal, Github, ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/portfolio-projects"
import { contactInfo } from "@/lib/nav"

type Repo={name:string;language:string|null;backup:boolean;commits:{date:string;sha:string;title:string}[]}
type Feed={items:Repo[];at:string}
const day=86400000
const localDay=(s:string)=>Math.floor((Date.parse(s)-10800000)/day)
const label=(name:string)=>projects.find(p=>p.links.github===contactInfo.github+"/"+name)?.title??name

export function GithubActivity(){
  const tr=useCopy()
  const dateFmt=new Intl.DateTimeFormat(tr("pt-BR","en-US","es-ES"),{timeZone:"America/Sao_Paulo",day:"2-digit",month:"short",year:"numeric"})
  const [feed,setFeed]=useState<Feed>()
  const [error,setError]=useState(false)
  const [repo,setRepo]=useState("")
  const [picked,pick]=useState<number>()
  useEffect(()=>{
    const controller=new AbortController()
    fetch("/api/github-activity",{signal:controller.signal}).then(async res=>{
      if(!res.ok)throw Error()
      const data:Feed=await res.json()
      if(!data.items.length)throw Error()
      setFeed(data)
    }).catch(()=>{if(!controller.signal.aborted)setError(true)})
    return ()=>controller.abort()
  },[])
  const list=feed?.items??[]
  const active=list.filter(r=>!repo||r.name===repo)
  const commits=active.flatMap(r=>r.commits.map(c=>({...c,name:r.name}))).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date))
  const end=feed?localDay(feed.at):0
  const start=end-181
  const counts=Array<number>(182).fill(0)
  for(const c of commits){
    const i=localDay(c.date)-start
    if(i>=0&&i<182)counts[i]++
  }
  const focus=picked??counts.lastIndexOf(Math.max(...counts))
  const langs=new Map<string,number>()
  for(const r of active)if(r.language)langs.set(r.language,(langs.get(r.language)||0)+1)
  return <section id="github" aria-labelledby="github-title" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h2 id="github-title" className="flex items-center gap-3 text-3xl font-semibold tracking-tight"><Github className="text-primary"/>{tr("Atividade no GitHub","GitHub activity","Actividad en GitHub")}</h2>
      <a className="btn-ghost" href={contactInfo.github} target="_blank" rel="noopener noreferrer">{tr("Ver perfil","View profile","Ver perfil")} <ArrowUpRight size={15}/></a>
    </div>
    {!feed?<p role="status" className="text-muted-foreground">{error?tr("A atividade está indisponível. Consulte o perfil no GitHub.","Activity unavailable. Visit GitHub.","Actividad no disponible. Consulta GitHub."):tr("Consultando repositórios públicos…","Loading public repositories…","Cargando repositorios públicos…")}</p>:
    <div className="card-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="min-w-0 max-w-full text-sm font-medium">{tr("Repositório","Repository","Repositorio")}
          <select className="mt-1 block w-full max-w-full rounded-xl border border-border bg-background p-3 text-sm" value={repo} onChange={e=>{setRepo(e.target.value);pick(undefined)}}>
            <option value="">{tr("Todos os projetos públicos","All public projects","Todos los proyectos públicos")} ({list.length})</option>
            {list.map(r=><option key={r.name} value={r.name}>{label(r.name)}</option>)}
          </select>
        </label>
        {repo&&<a className="text-sm font-medium text-primary hover:underline" href={contactInfo.github+"/"+repo} target="_blank" rel="noopener noreferrer">{tr("Abrir repositório","Open repository","Abrir repositorio")} ↗</a>}
      </div>
      <div className="mt-7 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold">{counts.reduce((a,b)=>a+b,0)} {tr("commits nas últimas 26 semanas","commits in the last 26 weeks","commits en las últimas 26 semanas")}</h3>
          <p className="mt-1 text-xs text-muted-foreground">{tr("Até 30 commits recentes por repositório, de todos os colaboradores.","Up to 30 recent commits per repository across all contributors.","Hasta 30 commits recientes por repositorio de todos los colaboradores.")}</p>
          <div aria-hidden="true" className="mt-5 grid grid-flow-col grid-rows-7 gap-[3px]" style={{gridTemplateColumns:"repeat(26,minmax(0,1fr))",gridTemplateRows:"repeat(7,auto)"}}>
            {counts.map((n,i)=><span key={i} onPointerEnter={()=>pick(i)} onClick={()=>pick(i)}
              className={"aspect-square rounded-[3px] "+(i===focus?"ring-2 ring-primary ring-offset-1 ring-offset-card ":"")+(n===0?"bg-secondary":n===1?"bg-primary/30":n<4?"bg-primary/55":n<8?"bg-primary/75":"bg-primary")}/>)}
          </div>
          <label className="mt-4 block text-sm">
            <span>{dateFmt.format(new Date((start+focus)*day+day/2))} · {counts[focus]} {counts[focus]===1?"commit":"commits"}</span>
            <input aria-label={tr("Explorar dia do histórico","Explore activity by day","Explorar por día")} className="block h-7 w-full accent-primary" type="range" min={0} max={181} value={focus} onChange={e=>pick(Number(e.target.value))}/>
          </label>
          {langs.size>0&&<div className="mt-4"><p className="mb-2 text-xs text-muted-foreground">{tr("Repositórios por linguagem principal","Repositories by primary language","Repositorios por lenguaje principal")}</p><div className="flex flex-wrap gap-2">{Array.from(langs).sort((a,b)=>b[1]-a[1]).map(([lang,total])=><span key={lang} className="chip">{lang} · {total}</span>)}</div></div>}
        </div>
        <div className="min-w-0" aria-live="polite">
          <h3 className="text-lg font-semibold">{tr("Últimos commits","Latest commits","Últimos commits")}</h3>
          {commits.filter(c=>c.title).slice(0,3).map(c=><a key={c.name+c.sha} href={contactInfo.github+"/"+c.name+"/commit/"+c.sha} target="_blank" rel="noopener noreferrer" className="group mt-3 block border-t border-border pt-3">
            <span className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground"><GitCommitHorizontal size={16}/>{label(c.name)} · {dateFmt.format(new Date(c.date))}</span>
            <span className="mt-1 block break-words text-sm font-medium group-hover:text-primary">{c.title} ↗</span>
          </a>)}
        </div>
      </div>
      <p className="mt-5 text-xs text-muted-foreground">{active.some(r=>r.backup)?tr("Alguns dados vêm da cópia pública de 15/12/2026.","Some records come from a public snapshot dated December 15, 2026.","Algunos datos provienen de la copia pública del 15/12/2026."):tr("Consulta em ","Retrieved on ","Consulta del ")+dateFmt.format(new Date(feed.at))+tr(" · Atualização a cada duas horas sob demanda."," · Refreshes every two hours on demand."," · Actualización cada dos horas bajo demanda.")}</p>
    </div>}
  </section>
}