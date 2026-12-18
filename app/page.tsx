"use client"

import { AiLab } from "@/components/ai-lab"
import { GithubActivity } from "@/components/github-activity"
import { Studio } from "@/components/studio"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"
import { ProjectsSection } from "@/components/projects-section"
import { TechSection } from "@/components/tech-section"
import { CvSection } from "@/components/cv-section"
import { ContactSection } from "@/components/contact-section"
import { CommandMenu, CommandMenuProvider } from "@/components/command-menu"

import { ComparacaoBuscas } from "@/components/comparacao-buscas"
import { projects, projectHash } from "@/lib/portfolio-projects"
import { useState,useEffect } from "react"

const rooms = {
 projects: ["Projetos", ProjectsSection],
 about: ["Perfil", AboutSection],
 "ai-lab": ["AI Lab", AiLab],
 experience: ["Trajetória", ExperienceSection],
 tech: ["Tecnologias", TechSection],
 github: ["GitHub", GithubActivity],
 cv: ["Currículo", CvSection],
 contact: ["Contato", ContactSection]
} as const

export default function Home(){
 const [room,setRoom]=useState("home")
 useEffect(()=>{
   function sync(){
    const hash=location.hash
    const id=hash.slice(1)
    setRoom(hash==="#demo-emporio"||projects.some(p=>projectHash(p.title)===hash)?"projects":
      Object.prototype.hasOwnProperty.call(rooms,id)||id==="portfolio"?id:"home")
   }
   sync()
   window.addEventListener("hashchange",sync)
   return ()=>window.removeEventListener("hashchange",sync)
 },[])
 const selected=rooms[room as keyof typeof rooms]
 const Content=selected?.[1]
 return <CommandMenuProvider>
 <CommandMenu/>
 <Studio room={room} label={selected?.[0]??""}>
 {room==="portfolio"?Object.entries(rooms).map(([key,[name]])=>
 <a key={key} href={"#"+key}>{name}<span aria-hidden>↗</span></a>):
 Content?<><Content/>{room==="ai-lab"&&<div className="mx-auto max-w-5xl px-5 pb-20"><ComparacaoBuscas/></div>}</>:null}
 </Studio></CommandMenuProvider>
}