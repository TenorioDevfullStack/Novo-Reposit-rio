"use client"
import {useReportCopy} from "./report-copy"

import { useCopy } from "./languages"
import { useState, useRef, useEffect } from "react"
import { AudioLines, Search, Zap, Play, Square, FlaskConical } from "lucide-react"
import report from "@/lib/emporio-avaliacao.json"

const experiments = [
  { name: "Energia", icon: Zap, project: "Energy Intelligence AI", slug: "energy-intelligence-ai" },
  { name: "Áudio", icon: AudioLines, project: "Ouvido de Máquina", slug: "ouvido-de-maquina" },
  { name: "Busca", icon: Search, project: "Empório da Música AI", slug: "emporio-da-musica-ai" },
]
const panel = "rounded-2xl bg-[#10152b] p-5 text-white sm:p-7 space-y-5 min-w-0"
const copy = "text-sm leading-relaxed text-muted-foreground"
function Slider({name,value,min,max,change,unit=""}:{name:string;value:number;min:number;max:number;change:(n:number)=>void;unit?:string}) {
  return <label className="block text-sm font-medium">
    <span className="flex justify-between gap-2">{name}<strong className="text-primary">{value}{unit}</strong></span>
    <input type="range" className="mt-2 h-6 w-full cursor-pointer accent-primary" min={min} max={max} value={value} onChange={e=>change(Number(e.target.value))}/>
  </label>
}

const historyKW = [25,28,27,30,32,29,34,36,35,38,41,39]
const average = historyKW.reduce((a,b)=>a+b,0)/historyKW.length
const slope = historyKW.reduce((a,b,i)=>a+(i-5.5)*(b-average),0)/143
const estimate = (i:number)=>average+slope*(i-5.5)
const prediction = estimate(12)
function Energy(){
  const tr=useCopy()
  const [load,setLoad]=useState(54)
  const [limit,setLimit]=useState(15)
  const deviation=(load/prediction-1)*100
  const alert=Math.abs(deviation)>limit
  const y=(v:number)=>170-v*2
  return <>
    <div className="space-y-5">
      <h3 className="text-2xl font-semibold tracking-tight">{tr("Quando o consumo vira alerta?","When should demand trigger an alert?","¿Cuándo debe activarse una alerta?")}</h3>
      <p className={copy}>{tr("Uma regressão linear usa 12 medições horárias simuladas para prever a próxima demanda. Mude a leitura e a tolerância para testar a regra de alerta.","Linear regression uses 12 simulated hourly readings to predict demand. Adjust the new reading and tolerance to test the alert.","Una regresión lineal usa 12 lecturas horarias simuladas para estimar la demanda. Ajusta la lectura y la tolerancia para probar la alerta.")}</p>
      <Slider name={tr("Nova leitura","New reading","Nueva lectura")} value={load} min={10} max={75} unit=" kW" change={setLoad}/>
      <Slider name={tr("Tolerância","Tolerance","Tolerancia")} value={limit} min={5} max={40} unit="%" change={setLimit}/>
      <button className="btn-ghost" onClick={()=>{setLoad(54);setLimit(15)}}>{tr("Restaurar valores","Reset","Restablecer")}</button>
    </div>
    <div className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-2"><span>{tr("Previsão de ","Forecast · ","Previsión · ")}{prediction.toFixed(1).replace(".",tr(",",".",","))} kW</span>
      <strong role="status" className={alert?"text-amber-300":"text-teal-300"}>{alert?tr("Fora da faixa","Outside range","Fuera del rango"):tr("Dentro da faixa","Within range","Dentro del rango")}</strong></div>
      <svg viewBox="0 0 400 184" className="w-full" aria-hidden="true">
        {[30,70,110,150].map(v=><path key={v} d={`M10 ${v}h380`} stroke="#313952"/>)}
        <rect x="357" width="26" y={y(prediction*(1+limit/100))} height={4*prediction*limit/100} fill="#5eead4" opacity=".25"/>
        <path d={`M10 ${y(estimate(0))} L370 ${y(prediction)}`} stroke="#c4b5fd" strokeDasharray="5 4" strokeWidth="2"/>
        <polyline points={[...historyKW,load].map((v,i)=>(10+i*30)+","+y(v)).join(" ")} fill="none" stroke="#5eead4" strokeWidth="3"/>
        <circle cx="370" cy={y(load)} r="6" fill={alert?"#fcd34d":"#5eead4"}/>
      </svg>
      <p className="text-sm text-slate-300"><span className="text-teal-300">{tr("Leituras","Readings","Lecturas")}</span> · <span className="text-violet-300">{tr("Tendência tracejada","Dashed trend line","Tendencia discontinua")}</span> · {tr("Faixa de tolerância à direita","Tolerance band on the right","Tolerancia a la derecha")}</p>
      <p className="text-sm">{Math.abs(deviation).toFixed(1).replace(".",tr(",",".",","))}% {deviation>0?tr("acima","above","por encima"):tr("abaixo","below","por debajo")} {tr("da previsão. O alerta considera desvios nos dois sentidos.","the forecast. Deviations in either direction can trigger an alert.","de la previsión. La alerta considera desviaciones en ambos sentidos.")}</p>
    </div>
  </>
}

function Sound(){
  const tr=useCopy()
  const [level,setLevel]=useState(60)
  const [playing,setPlaying]=useState("")
  const [error,setError]=useState(false)
  const ctx=useRef<AudioContext|null>(null)
  useEffect(()=>()=>{void ctx.current?.close();ctx.current=null},[])
  const signal=(t:number,n:number)=>Math.sin(2*Math.PI*125*t)+n/100*Math.sin(2*Math.PI*750*t)
  function play(name:string,n:number){
    void ctx.current?.close()
    ctx.current=null
    setPlaying("")
    if(playing===name)return
    try{
      const audio=new AudioContext()
      ctx.current=audio
      const buffer=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate)
      const data=buffer.getChannelData(0)
      for(let i=0;i<data.length;i++)data[i]=.065*signal(i/audio.sampleRate,n)*Math.min(1,i/900,(data.length-i)/900)
      const source=audio.createBufferSource()
      source.buffer=buffer
      source.connect(audio.destination)
      source.onended=()=>{if(ctx.current===audio){setPlaying("");ctx.current=null;void audio.close()}}
      source.start()
      setPlaying(name)
      setError(false)
    }catch{setError(true);setPlaying("")}
  }
  return <>
    <div className="space-y-5">
      <h3 className="text-2xl font-semibold tracking-tight">{tr("Você ouve a diferença?","Can you hear the difference?","¿Notas la diferencia?")}</h3>
      <p className={copy}>{tr("Compare um tom de 125 Hz com o mesmo sinal acrescido de 750 Hz. Os sons são sintéticos e ilustram a análise de amplitude. O teste não diagnostica máquinas.","Compare a 125 Hz tone with a mix of 125 and 750 Hz. These synthetic sounds illustrate amplitude analysis only.","Compara un tono de 125 Hz con una mezcla de 125 y 750 Hz. Estos sonidos sintéticos ilustran el análisis de amplitud.")}</p>
      <Slider name={tr("Intensidade do segundo tom","Second tone level","Intensidad del segundo tono")} value={level} min={0} max={100} unit="%" change={v=>{setLevel(v);if(playing)play(playing,0)}}/>
      <div className="flex flex-wrap gap-2">{[tr("Referência","Reference","Referencia"),tr("Mistura","Mix","Mezcla")].map((name,i)=><button key={name} className="btn-ghost" onClick={()=>play(name,i?level:0)}>{playing===name?<Square size={15}/>:<Play size={15}/>}{playing===name?tr("Parar","Stop","Detener"):name}</button>)}</div>
      <p className={copy} role="status">{error?tr("Áudio indisponível neste navegador.","Audio unavailable in this browser.","Audio no disponible en este navegador."):tr("Cada amostra dura dois segundos. Comece com volume baixo.","Each sample lasts two seconds. Start at low volume.","Cada muestra dura dos segundos. Empieza con un volumen bajo.")}</p>
    </div>
    <div className={panel}>{[0,level].map((n,i)=><div key={i}>
      <p className="flex justify-between text-sm">{i?tr("Mistura","Mix","Mezcla"):tr("Referência","Reference","Referencia")}<span>RMS {Math.sqrt((1+(n/100)**2)/2).toFixed(3).replace(".",tr(",",".",","))}</span></p>
      <svg viewBox="0 0 400 100" className="w-full" aria-hidden="true"><path d="M0 50H400" stroke="#475569"/><polyline points={Array.from({length:401},(_,x)=>x+","+(50-22*signal(x/12500,n))).join(" ")} stroke={i?"#5eead4":"#c4b5fd"} strokeWidth="2" fill="none"/></svg>
    </div>)}<p className="text-sm text-slate-300">{tr("RMS mede a amplitude eficaz do sinal antes do ajuste de volume.","RMS measures signal amplitude before volume adjustment.","RMS mide la amplitud eficaz antes de ajustar el volumen.")}</p></div>
  </>
}

function Retrieval(){
  const tr=useCopy()
  const [k,setK]=useState(1)
  const [method,setMethod]=useState<"bm25"|"pgvector">("pgvector")
  const hits=report.results.map(row=>row[method].slice(0,k).includes(row.expected))
  const [index,setIndex]=useState(0)
  const row=report.results[index]
  const translate=useReportCopy()
  const titles:Record<string,string>=Object.fromEntries(Object.entries(report.titles).map(([id,title])=>[id,translate(title)]))
  return <>
    <div className="space-y-5">
      <h3 className="text-2xl font-semibold tracking-tight">{tr("Quantas seções vale consultar?","How many sections should we retrieve?","¿Cuántas secciones conviene consultar?")}</h3>
      <p className={copy}>{tr("Recalcule os acertos de busca em 20 perguntas já avaliadas. Um acerto indica que a seção esperada apareceu entre os resultados selecionados.","Test 20 recorded Portuguese queries. A hit means the expected section appeared among the retrieved results.","Prueba 20 consultas registradas en portugués. Hay un acierto si la sección esperada aparece entre los resultados.")}</p>
      <div className="flex flex-wrap gap-2">{(["bm25","pgvector"] as const).map(m=><button key={m} aria-pressed={method===m} className={method===m?"btn-primary":"btn-ghost"} onClick={()=>setMethod(m)}>{m==="bm25"?"BM25":"MiniLM + pgvector"}</button>)}</div>
      <Slider name={tr("Máximo de seções por pergunta","Maximum sections per question","Máximo de secciones por pregunta")} min={1} max={3} value={k} change={setK}/>
      <p className={copy}>{tr("Selecione um número para inspecionar a pergunta e o resultado registrado.","Choose a number to see the original question and result.","Elige un número para ver la pregunta y el resultado originales.")}</p>
    </div>
    <div className={panel}>
      <strong role="status">{hits.filter(Boolean).length}{tr(" de "," of "," de ")}{hits.length}{tr(" acertos"," hits"," aciertos")}</strong>
      <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-10">{hits.map((hit,i)=><button key={i} aria-label={tr("Pergunta ","Question ","Pregunta ")+(i+1)+(hit?tr(", acerto",", hit",", acierto"):tr(", erro",", miss",", fallo"))} aria-pressed={index===i} onClick={()=>setIndex(i)} className={"min-h-9 rounded-md text-xs font-semibold aria-pressed:ring-2 aria-pressed:ring-white "+(hit?"bg-teal-300/20 text-teal-200":"bg-slate-700 text-slate-200")}>{i+1}{hit?"✓":"×"}</button>)}</div>
      <div aria-live="polite" className="space-y-3 text-sm"><p className="text-lg">{translate(row.question)}</p><p>{tr("Esperada ·","Expected ·","Esperada ·")} {titles[row.expected] || row.expected}</p><p className="text-slate-300">{tr("Busca ·","Retrieved ·","Búsqueda ·")} {row[method].slice(0,k).map(id=>titles[id]||id).join(" · ")||tr("Nenhuma seção encontrada","No sections found","No se encontraron secciones")}</p></div>
    </div>
  </>
}

export function AiLab(){
  const tr=useCopy()
  const [active,setActive]=useState(0)
  const experiment=experiments[active]
  return <section id="ai-lab" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="lab-title">
    <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
      <h2 id="lab-title" className="flex items-center gap-3 text-4xl font-semibold tracking-tight"><FlaskConical className="text-primary" size={32}/>AI Lab</h2>
      <div role="group" aria-label={tr("Experimentos","Experiments","Experimentos")} className="flex flex-wrap gap-2">{experiments.map(({icon:Icon,name},i)=><button key={name} type="button" className={active===i?"btn-primary":"btn-ghost"} aria-pressed={active===i} onClick={()=>setActive(i)}><Icon size={16}/>{[tr("Energia","Energy","Energía"),tr("Áudio","Audio","Audio"),tr("Busca","Search","Búsqueda")][i]}</button>)}</div>
    </div>
    <div className="card-surface p-5 sm:p-8">
      <p className="eyebrow mb-5">{experiment.project}</p>
      <div className="grid items-center gap-7 lg:grid-cols-2">{active===0?<Energy/>:active===1?<Sound/>:<Retrieval/>}</div>
      <a href={"#projeto-"+experiment.slug} className="mt-6 inline-block text-sm font-semibold text-primary hover:underline">{tr("Conhecer o projeto","View project","Ver proyecto")} ↗</a>
    </div>
  </section>
}
