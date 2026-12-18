"use client"

import {useEffect,useState} from "react"
import {Studio} from "./studio"
import {ArrowUpRight,Github} from "lucide-react"

import {projects,topics,projectHash} from "@/lib/portfolio-projects"
import {summaries} from "@/lib/local-projects"
import {cvPaths} from "@/lib/nav"
import {ContactSection} from "./contact-section"
import {AiLab} from "./ai-lab"
import {GithubActivity} from "./github-activity"

const roles={
  ia:["Empório da Música AI","SmartDev AI","Ouvido de Máquina"],
  dados:["SmartPrice AI","Energy Intelligence AI","Ouvido de Máquina"],
  "full-stack":["Vitrine","ObraGest","StockManager"]
}
type Role=keyof typeof roles
export default function International({lang,area}:{lang:"en"|"es";area?:Role}){
  const t=(en:string,es:string)=>lang==="en"?en:es
  const base="/"+lang
  const [page,setPage]=useState("home")
  const labelsById:Record<string,string>={projects:t("Projects","Proyectos"),about:t("Profile","Perfil"),"ai-lab":"AI Lab",experience:t("Experience","Trayectoria"),tech:t("Technology","Tecnologías"),github:"GitHub",cv:t("Résumé","CV"),contact:t("Contact","Contacto")}
  const [filter,setFilter]=useState(0)
  const [selected,select]=useState("")
  const [query,search]=useState("")
  const labels=[t("Featured","Destacados"),t("Generative AI","IA generativa"),t("Data & ML","Datos y ML"),t("Automation & IoT","Automatización e IoT"),t("Web & simulation","Web y simulación"),"GitHub",t("All","Todos")]
  const roleNames={ia:t("AI Engineering","Ingeniería de IA"),dados:t("Data Science","Ciencia de Datos"),"full-stack":"Full Stack"}
  const recruiting=t("Recruiter mode","Modo reclutador")
  useEffect(()=>{
    function sync(){
      const hash=location.hash
      const key=hash.slice(1)
      setPage(projects.some(p=>projectHash(p.title)===hash)?"projects":Object.keys(labelsById).includes(key)||key==="portfolio"?key:"home")
      if(projects.some(p=>projectHash(p.title)===hash)){
        search("")
        setFilter(6)
        select(hash)
        requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView({block:"center"}))
      }else select("")
    }
    sync()
    window.addEventListener("hashchange",sync)
    return ()=>window.removeEventListener("hashchange",sync)
  },[])
  const visible=area?roles[area].map(name=>projects.find(p=>p.title===name)!):projects.filter((p,i)=>{
    const matches=filter===0?i<3:filter===5?!!p.links.github:filter===6||Object.values(topics)[filter-1].includes(p.title)
    return matches&&[p.title,...p.tags,...summaries[p.title]].join(" ").toLowerCase().includes(query.toLowerCase().trim())
  })

 const room=area?"recruit":page
 return <Studio lang={lang} room={room} label={area?recruiting:labelsById[page]||""}>
 {room==="portfolio"&&Object.entries(labelsById).map(([id,name])=><a href={"#"+id} key={id}>{name}<span aria-hidden>↗</span></a>)}
 {area?<div className="space-y-6 py-10">
          <a href={base} className="text-sm text-primary">← {t("Full portfolio","Portafolio completo")}</a>
          <p className="eyebrow">{recruiting} · Leandro Tenório</p>
          <h1 className="text-4xl font-semibold tracking-tight">{roleNames[area]}</h1>
          <nav className="flex flex-wrap gap-2">{(Object.keys(roles) as Role[]).map(key=><a key={key} href={base+"/recrutador/"+key} className={area===key?"btn-primary":"btn-ghost"} aria-current={area===key?"page":undefined}>{roleNames[key]}</a>)}</nav>
          <p className="max-w-2xl text-muted-foreground">{area==="ia"?t("I work on conversational agents and retrieval evaluation. In a FIAP team project I proposed comparing two pumps to assess anomaly detection.","Trabajo con agentes conversacionales y evaluación de búsquedas. En un proyecto de FIAP propuse comparar dos bombas para evaluar la detección de anomalías."):area==="dados"?t("My experience coordinating inspections informs how I approach forecasting, validation and anomaly detection.","Mi experiencia coordinando inspecciones orienta mi trabajo con predicción, validación y detección de anomalías."):t("I completed full-stack training at OneBitCode. Managing supplies inspired my inventory application.","Completé la formación Full Stack en OneBitCode. La gestión de materiales inspiró mi aplicación de inventario.")}</p>
          <a href="#cv" className="btn-ghost">{t("Résumé & contact","CV y contacto")} ↓</a>
        </div>:null}
 {(area||page==="projects")&&<section id="projects" className="scroll-mt-24 space-y-5">
          <h2 className="text-3xl font-semibold tracking-tight">{t("Projects","Proyectos")}</h2>
          {!area&&<><div className="flex flex-wrap gap-2">{labels.map((l,i)=><button key={l} aria-pressed={i===filter} className={filter===i?"btn-primary":"btn-ghost"} onClick={()=>{setFilter(i);select("");search("")}}>{l}</button>)}</div>
          <input type="search" value={query} className="w-full rounded-xl border border-border bg-card p-3" placeholder={t("Search all projects or technologies","Buscar proyectos o tecnologías")} aria-label={t("Search projects","Buscar proyectos")} onChange={e=>{search(e.target.value);setFilter(6);select("")}}/>
          <p role="status" className="text-sm text-muted-foreground">{visible.length} / {projects.length} {t("projects","proyectos")}</p></>}
          <div className={"grid gap-5 sm:grid-cols-2 "+(area?"lg:grid-cols-2":"")}>
            {visible.map(p=>{
              const hash=projectHash(p.title),Icon=p.icon,summary=summaries[p.title]
              return <article key={p.title} id={hash.slice(1)} className={"card-surface card-hover flex min-w-0 flex-col gap-4 overflow-hidden p-5 "+(selected===hash?"ring-2 ring-primary":"")}>
                {p.images[0]&&<img alt={p.title} src={p.images[0]} loading="lazy" className="aspect-[2.3] w-full rounded-xl object-cover object-top"/>}
                <h3 className="flex items-center gap-2 text-xl font-semibold"><Icon className="shrink-0 text-primary" size={21}/>{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{summary[lang==="en"?1:2]}</p>
                <div className="mt-auto flex flex-wrap gap-2">{summary[0].split(" · ").map(tag=><span className="chip" key={tag}>{tag}</span>)}</div>
                <div className="flex flex-wrap gap-4 border-t border-border pt-3 text-sm font-semibold text-primary">
                  <a href={"/"+hash} target="_blank" rel="noopener noreferrer">{t("Full case (PT)","Caso completo (PT)")} ↗</a>
                  {p.links.github&&<a className="flex items-center gap-1" href={p.links.github} target="_blank" rel="noopener noreferrer"><Github size={15}/>GitHub</a>}
                  {p.links.demo&&<a href={p.links.demo} target="_blank" rel="noopener noreferrer">{t("Open app","Abrir aplicación")} ↗</a>}
                </div>
              </article>
            })}
          </div>
        </section>}
 {!area&&page==="ai-lab"&&<><AiLab/><div className="card-surface space-y-6 p-7 shadow-lg">
            <p className="eyebrow">Empório da Música AI</p>
            <h2 className="text-2xl font-semibold">{t("Did the agent find the right section?","¿Encontró el agente la sección correcta?")}</h2>
            <p className="text-sm text-muted-foreground">{t("For each of 20 questions, we checked whether the correct section of the store manual appeared in the top three results.","Para cada una de las 20 preguntas comprobamos si la sección correcta del manual aparecía entre los tres primeros resultados.")}</p>
            {[6,15].map((n,i)=><div key={n}><div className="mb-2 flex justify-between text-sm"><span>{i?"MiniLM + pgvector":"BM25"}</span><strong>{n} / 20</strong></div><div className="h-2 rounded-full bg-secondary"><div className="h-full rounded-full bg-primary" style={{width:n*5+"%"}}/></div></div>)}
            <a className="inline-flex items-center gap-2 font-semibold text-primary" href="#ai-lab">{t("Try AI Lab","Probar AI Lab")}<ArrowUpRight size={16}/></a>
          </div></>}
 {!area&&page==="github"&&<GithubActivity/>}
 {(area||page==="about")&&<section id="about" className="card-surface scroll-mt-24 space-y-4 p-6">
          <h2 className="text-2xl font-semibold">{t("Profile & education","Perfil y formación")}</h2>
          <p>{t("Based in São Paulo. I study Artificial Intelligence at FIAP and completed training in electronics at Etec Zona Sul and full-stack development at OneBitCode.","Vivo en São Paulo. Estudio Inteligencia Artificial en FIAP y completé mi formación en electrónica en Etec Zona Sul y desarrollo Full Stack en OneBitCode.")}</p>
          </section>}
 {(area||page==="experience")&&<section><h2>{labelsById.experience}</h2><p id="experience" className="scroll-mt-24 text-muted-foreground">{t("I lead a building maintenance team at Quality Air for Galeria Magalu. Coordinating inspections and supplies inspired StockManager and Ouvido de Máquina.","Lidero un equipo de mantenimiento en Quality Air para Galeria Magalu. La coordinación de inspecciones y materiales inspiró StockManager y Ouvido de Máquina.")}</p></section>}
 {(area||page==="tech")&&<section><h2>{labelsById.tech}</h2><div id="tech" className="flex scroll-mt-24 flex-wrap gap-2">{["Python","SQL","TypeScript","Next.js","Pandas","Scikit-learn","Docker"].map(s=><span key={s} className="chip">{s}</span>)}</div></section>}
 {(area||page==="cv")&&<section id="cv" className="card-surface scroll-mt-24 space-y-5 p-6">
          <h2 className="text-2xl font-semibold">{t("Résumés in Portuguese","Currículos en portugués")}</h2>
          <div className="flex flex-wrap gap-2">{area!=="dados"&&<a className="btn-primary" href={cvPaths.pdf}>{roleNames.ia} · PDF</a>}{area!=="ia"&&<a className="btn-ghost" href={cvPaths.dataPdf}>{roleNames.dados} · PDF</a>}</div>
          <a href="#contact" className="inline-block font-medium text-primary">{t("Contact me","Contactar")} ↓</a>
        </section>}
 {(area||page==="contact")&&<ContactSection/>}
 </Studio>
}