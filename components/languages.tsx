"use client"

import {usePathname} from "next/navigation"
import {useEffect} from "react"

export function useLanguage(){
  const part=usePathname()?.split("/")[1]
  return part==="en"||part==="es"?part:"pt"
}
export function Languages(){
  const lang=useLanguage()
  const path=usePathname()
  useEffect(()=>{document.documentElement.lang=lang==="pt"?"pt-BR":lang},[lang])
  return <select aria-label={lang==="en"?"Language":"Idioma"} className="h-10 w-[4.2rem] shrink-0 rounded-full border border-border bg-card px-2 text-sm font-semibold text-foreground"
    value={lang} onChange={e=>{
      const target=e.target.value
      const prefix=target==="pt"?"":"/"+target
      const rest=path.replace(/^\/(en|es)(?=\/|$)/,"")
      location.assign((prefix+rest||"/")+location.search+location.hash)
    }}>
    <option value="pt" lang="pt-BR">PT</option><option value="en" lang="en">EN</option><option value="es" lang="es">ES</option>
  </select>
}
export function useCopy(){
  const lang=useLanguage()
  return (pt:string,en:string,es:string)=>lang==="pt"?pt:lang==="en"?en:es
}