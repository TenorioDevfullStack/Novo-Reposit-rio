"use client"

import {useState} from "react"
import report from "@/lib/emporio-avaliacao.json"
import {useCopy} from "./languages"

export function Results({search}:{search:boolean}){
  const tr=useCopy()
  const [i,set]=useState(search?2:1)
  const total=search?report.results.length:i===0?143:111
  const rows=search? (["bm25","pgvector"] as const).map(key=>({
    name:key==="bm25"?"BM25":"MiniLM + pgvector",
    n:report.results.filter(row=>row[key].slice(0,i+1).includes(row.expected)).length
  })):[{name:tr("Amplitude","Amplitude","Amplitud"),n:i===0?96:61},{name:"Isolation Forest",n:i===0?63:29}]
  const label=search?tr("Limite de seções por pergunta","Sections per question","Secciones por pregunta"):tr("Bomba avaliada","Pump under test","Bomba evaluada")
  return <figure className="card-surface my-9 space-y-6 p-5 sm:p-7">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <figcaption className="text-sm font-semibold">{label}</figcaption>
      <div role="group" aria-label={label} className="flex gap-2">
        {(search?["1","2","3"]:["00","02"]).map((v,j)=><button type="button" key={v} aria-pressed={i===j} onClick={()=>set(j)} className="size-11 rounded-xl border border-border font-semibold aria-pressed:bg-primary aria-pressed:text-primary-foreground">{v}</button>)}
      </div>
    </div>
    <div className="space-y-5" aria-live="polite" aria-atomic="true">
      {rows.map(({name,n},j)=><div key={name}>
        <div className="mb-2 flex flex-wrap justify-between gap-1 text-sm"><span>{name}</span><strong className="tabular-nums">{n} / {total} · {(n*100/total).toLocaleString(tr("pt-BR","en-US","es-ES"),{maximumFractionDigits:1})}%</strong></div>
        <div className="h-3 overflow-hidden rounded-full bg-secondary"><div style={{width:n*100/total+"%"}} className={"h-full rounded-full transition-[width] duration-300 "+(j?"bg-primary":"bg-teal-600 dark:bg-teal-400")}/></div>
      </div>)}
    </div>
    <p className="text-sm text-muted-foreground">{search?tr("Perguntas com a seção esperada entre os resultados.","Questions with the expected section among the results.","Preguntas con la sección esperada entre los resultados."):tr("Gravações anômalas que geraram alerta.","Anomalous recordings that triggered an alert.","Grabaciones anómalas que generaron una alerta.")}</p>
  </figure>
}