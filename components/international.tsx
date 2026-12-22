"use client"

import {useEffect,useState} from "react"
import {Languages} from "./languages"
import {contactInfo,cvPaths} from "@/lib/nav"
import {Studio} from "./studio"
import {TechSection} from "./tech-section"
import {CvSection} from "./cv-section"
import {ExperienceSection} from "./experience-section"
import {AboutSection} from "./about-section"
import {ComparacaoBuscas} from "./comparacao-buscas"
import {EmporioDemo} from "./emporio-demo"
import {Github} from "lucide-react"

import {projects,topics,projectHash} from "@/lib/portfolio-projects"
import {summaries,projectNotes} from "@/lib/local-projects"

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
  const labelsById:Record<string,string>={projects:t("Projects","Proyectos"),about:t("Profile","Perfil"),"ai-lab":"AI Lab",experience:t("Experience","Trayectoria"),tech:t("Technologies","Tecnologías"),github:"GitHub",cv:"CV",contact:t("Contact","Contacto")}
  const [filter,setFilter]=useState(0)
  const [selected,select]=useState("")
  const [query,search]=useState("")
  const labels=[t("Featured","Destacados"),t("Generative AI","IA generativa"),t("Data & ML","Datos y ML"),t("Automation & IoT","Automatización e IoT"),t("Web & simulation","Web y simulación"),"GitHub",t("All","Todos")]
  const roleNames={ia:t("AI Engineering","Ingeniería de IA"),dados:t("Data Science","Ciencia de Datos"),"full-stack":"Full Stack"}
  const skills={
    ia:["Python","RAG","APIs","TypeScript",t("Machine learning","Aprendizaje automático")],
    dados:["Python","pandas","SQL","scikit-learn",t("Time-based validation","Validación temporal")],
    "full-stack":["React","TypeScript","Next.js","Node.js","MongoDB","PostgreSQL"]
  }
  const recruiting=t("For recruiters","Para reclutadores")
  useEffect(()=>{
    function sync(){
      const hash=location.hash
      const key=hash.slice(1)
      setPage(hash==="#demo-emporio"||projects.some(p=>projectHash(p.title)===hash)?"projects":Object.keys(labelsById).includes(key)||key==="portfolio"?key:"home")
      if(hash==="#projects"){setFilter(0);search("")}
      if(hash==="#demo-emporio"){search("");setFilter(0);select("");requestAnimationFrame(()=>document.getElementById("demo-emporio")?.scrollIntoView({block:"center"}));return}
      if(projects.some(p=>projectHash(p.title)===hash)){
        search("")
        setFilter(6)
        select(hash)
        requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView({block:"center"}))
      }else select("")
    }
    sync()
    if(area && location.hash) requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
    window.addEventListener("hashchange",sync)
    return ()=>window.removeEventListener("hashchange",sync)
  },[])
  const visible=area?roles[area].map(name=>projects.find(p=>p.title===name)).filter((item):item is (typeof projects)[number]=>!!item):projects.filter((p,i)=>{
    const matches=filter===0?i<3:filter===5?!!p.links.github:filter===6||Object.values(topics)[filter-1].includes(p.title)
    return matches&&[p.title,...p.tags,...(summaries[p.title]??[])].join(" ").toLowerCase().includes(query.toLowerCase().trim())
  })

 const room=area?"recruit":page
 return <Studio lang={lang} room={room} label={area?recruiting:labelsById[page]||""}>
 {room==="portfolio"&&Object.entries(labelsById).map(([id,name])=><a href={"#"+id} key={id}>{name}<span aria-hidden>↗</span></a>)}
 {area?<div className="space-y-6 py-10">
          <div className="flex items-center justify-between gap-3"><a href={base+"/#portfolio"} className="inline-flex text-sm text-primary">← {t("Full portfolio","Portafolio completo")}</a><Languages/></div>
          <p className="eyebrow">{recruiting} · Leandro Tenório</p>
          <h1 className="text-4xl font-semibold tracking-tight">{roleNames[area]}</h1>
          <nav className="flex flex-wrap gap-2">{(Object.keys(roles) as Role[]).map(key=><a key={key} href={base+"/recrutador/"+key} className={area===key?"btn-primary":"btn-ghost"} aria-current={area===key?"page":undefined}>{roleNames[key]}</a>)}</nav>
          <p className="max-w-2xl text-muted-foreground">{area==="ia"?t("I work on conversational agents and retrieval evaluation. In a FIAP team project I proposed comparing two pumps to assess anomaly detection.","Trabajo con agentes conversacionales y evaluación de búsquedas. En un proyecto de FIAP propuse comparar dos bombas para evaluar la detección de anomalías."):area==="dados"?t("My experience coordinating inspections informs how I approach forecasting, validation and anomaly detection.","Mi experiencia coordinando inspecciones orienta mi trabajo con predicción, validación y detección de anomalías."):t("I completed full-stack training at OneBitCode. Managing supplies inspired my inventory application.","Completé la formación en desarrollo full stack en OneBitCode. La gestión de materiales inspiró mi aplicación de inventario.")}</p>
          <div className="flex flex-wrap gap-2">{skills[area].map(skill=><span className="chip" key={skill}>{skill}</span>)}</div>
          <p>{t("CV files are in Portuguese.","Los archivos del CV están en portugués.")}</p>
          <div className="flex flex-wrap gap-2">
            {area!=="dados"&&<a className="btn-ghost" href={cvPaths.pdf} target="_blank" rel="noopener noreferrer">{roleNames.ia} · PDF</a>}
            {area!=="ia"&&<a className="btn-ghost" href={cvPaths.dataPdf} target="_blank" rel="noopener noreferrer">{roleNames.dados} · PDF</a>}
            <a className="btn-ghost" href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="btn-primary" href={"mailto:"+contactInfo.email+"?subject="+encodeURIComponent(t("Opportunity in ","Oportunidad en ")+roleNames[area])}>{t("Email me","Enviar correo")}</a>
          </div>
          <a href="#cv" onClick={()=>requestAnimationFrame(()=>document.getElementById("cv")?.scrollIntoView())} className="btn-ghost">{t("CV and contact","CV y contacto")} ↓</a>
        </div>:null}
 {(area||page==="projects")&&<section id="projects" className="scroll-mt-24 space-y-5">
          <h2 className="text-3xl font-semibold tracking-tight">{t("Projects","Proyectos")}</h2>
          {!area&&<><div className="flex flex-wrap gap-2">{labels.map((l,i)=><button key={l} aria-pressed={i===filter} className={filter===i?"btn-primary":"btn-ghost"} onClick={()=>{setFilter(i);select("");search("")}}>{l}</button>)}</div>
          <input type="search" value={query} className="w-full rounded-xl border border-border bg-card p-3" placeholder={t("Search all projects or technologies","Buscar proyectos o tecnologías")} aria-label={t("Search projects","Buscar proyectos")} onChange={e=>{search(e.target.value);setFilter(6);select("")}}/>
          <p role="status" className="text-sm text-muted-foreground">{visible.length} / {projects.length} {t("projects","proyectos")}</p></>}
          {!area&&(filter===0||visible.some(p=>p.title==="Empório da Música AI"))&&<EmporioDemo/>}
          <div className={"grid gap-5 sm:grid-cols-2 "+(area?"lg:grid-cols-2":"")}>
            {visible.map(p=>{
              const hash=projectHash(p.title),Icon=p.icon,summary=summaries[p.title]??[p.tags.join(" · "),p.description,p.description]
              return <article key={p.title} id={hash.slice(1)} className={"card-surface card-hover flex min-w-0 flex-col gap-4 overflow-hidden p-5 "+(selected===hash?"ring-2 ring-primary":"")}>
                {p.images[0]&&<img alt={p.title} src={p.images[0]} loading="lazy" className="aspect-[2.3] w-full rounded-xl object-cover object-top"/>}
                <h3 className="flex items-center gap-2 text-xl font-semibold"><Icon className="shrink-0 text-primary" size={21}/>{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{summary[lang==="en"?1:2]}</p>
                <details key={selected===hash?"selected":"default"} open={selected===hash} className="text-sm leading-relaxed">
                  <summary className="cursor-pointer font-medium text-primary">{t("Project details","Detalles del proyecto")}</summary>
                  <p className="my-3">{projectNotes[p.title]?.[lang==="en"?0:1]}</p>
                  {p.images.length>0&&<div className="grid grid-cols-2 gap-2">{p.images.map((src,i)=><a key={src} target="_blank" rel="noopener noreferrer" href={src}><img loading="lazy" className="rounded-lg" src={src} alt={p.title+" · "+t("Image ","Imagen ")+(i+1)}/></a>)}</div>}
                </details>
                <div className="mt-auto flex flex-wrap gap-2">{summary[0].split(" · ").map(tag=><span className="chip" key={tag}>{tag}</span>)}</div>
                <div className="portfolio-actions flex flex-wrap gap-2 border-t border-border pt-3 text-sm font-semibold text-primary">
                  <a href={"/"+hash} target="_blank" rel="noopener noreferrer">{t("Full case study (Portuguese)","Caso completo (en portugués)")} ↗</a>
                  {p.links.github&&<a className="flex items-center gap-1" href={p.links.github} target="_blank" rel="noopener noreferrer"><Github size={15}/>GitHub</a>}
                  {p.links.demo&&<a href={p.links.demo} target="_blank" rel="noopener noreferrer">{t("Open app","Abrir aplicación")} ↗</a>}
                </div>
              </article>
            })}
          </div>
        </section>}
 {!area&&page==="ai-lab"&&<><AiLab/><ComparacaoBuscas/></>}
 {!area&&page==="github"&&<GithubActivity/>}
 {(area||page==="about")&&<AboutSection/>}
 {(area||page==="experience")&&<ExperienceSection/>}
 {(area||page==="tech")&&<TechSection/>}
 {(area||page==="cv")&&<CvSection/>}
  {(area||page==="contact")&&<ContactSection/>}
 </Studio>
}