"use client"
import {Atmosphere} from "./atmosphere"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { SlidersHorizontal, Pause, Play, ArrowDownRight, ArrowUpRight, Volume2, VolumeX, X } from "lucide-react"
import styles from "./studio.module.css"

import { Languages } from "@/components/languages"

// Continuous layers share a clock. Only their gains change between rooms.
type Period="mor"|"day"|"sun"|"night"
function periodAt(hour:number):Period {
 return hour<6||hour>=19?"night":hour<12?"mor":hour<17?"day":"sun"
}

function useLocalPeriod(){
 const [current,setCurrent]=useState<Period|null>(null)
 useEffect(()=>{
   let timer:number
   function sync(){
     window.clearTimeout(timer)
     const now=new Date()
     setCurrent(periodAt(now.getHours()))
     timer=window.setTimeout(sync,60000-now.getSeconds()*1000-now.getMilliseconds())
   }
   sync()
   window.addEventListener("focus",sync)
   window.addEventListener("pageshow",sync)
   document.addEventListener("visibilitychange",sync)
   return ()=>{
     window.clearTimeout(timer)
     window.removeEventListener("focus",sync)
     window.removeEventListener("pageshow",sync)
     document.removeEventListener("visibilitychange",sync)
   }
 },[])
 return current
}

const soundscapes:Record<string,number[]>={
 home:[.054,.085,.68,0,0],portfolio:[.036,.145,.35,0,0],
 projects:[.028,.07,.27,0,.48],github:[.022,.105,.18,0,.32],
 about:[.031,.062,.26,.92,0],experience:[.039,.078,.31,.66,0],
 "ai-lab":[.018,.043,.14,0,.26],tech:[.024,.08,.15,0,.61],
 cv:[.036,.05,.5,0,0],contact:[.042,.123,.49,0,0],
 blog:[.028,.059,.32,0,0],recruit:[.021,.062,.22,0,0]
}
function makeMix(ac:AudioContext){
 const piano=ac.createGain(),ambient=ac.createGain()
 piano.gain.value=0;ambient.gain.value=0
 piano.connect(ac.destination);ambient.connect(ac.destination)
 const sr=ac.sampleRate
 function layer(seconds:number,frequency:number,write:(samples:Float32Array)=>void){
   const buffer=ac.createBuffer(1,Math.round(sr*seconds),sr)
   write(buffer.getChannelData(0))
   const source=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
   source.buffer=buffer;source.loop=true;gain.gain.value=0
   filter.type="lowpass";filter.frequency.value=frequency;filter.Q.value=-3
   source.connect(filter).connect(gain).connect(ambient)
   source.start()
   return gain.gain
 }
 function noise(data:Float32Array){
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 }
 const rain=layer(6.7,2350,noise)
 const city=layer(14.9,360,data=>{
   noise(data)
   for(let i=0;i<data.length;i++){
     const phase=i/data.length*2*Math.PI
     data[i]*=.63+.21*Math.sin(phase)+.15*Math.cos(phase*3)
   }
 })
 function grain(seconds:number,count:number,kind:"rain"|"record"|"keys"){
   return layer(seconds,kind==="keys"?1800:3700,data=>{
     for(let i=0;i<count;i++){
       const pos=Math.floor(sr*(kind==="keys"?1.7+Math.floor(i/5)*4.6+i%5*.14+Math.random()*.08:Math.random()*(seconds-.12)))
       const decay=kind==="record"? .0018:kind==="keys"? .009:.014
       const hz=kind==="keys"?320+Math.random()*170:980+Math.random()*1700
       const level=(.25+Math.random()*.75)*(kind==="keys" ? .09:kind==="record" ? .045:.033)
       for(let j=0;j<sr*decay*7&&pos+j<data.length;j++){
         const u=j/sr
         const tone=kind==="record"?0:Math.sin(2*Math.PI*hz*u)*.55
         data[pos+j]+=level*Math.exp(-u/decay)*(tone+Math.random()*2-1)
       }
     }
     if(kind==="record")for(let i=0;i<data.length;i++)data[i]+=(Math.random()-.5)*.012
   })
 }
 const tracks=[rain,city,grain(10.3,390,"rain"),grain(8.9,47,"record"),grain(16.8,15,"keys")]
 return {piano,adjust(room:string,music:number,background:number,period:Period){
   const now=ac.currentTime
   piano.gain.setTargetAtTime(music/100,now,.035)
   ambient.gain.setTargetAtTime(background/100,now,.055)
   const levels=soundscapes[room]??soundscapes.home
   tracks.forEach((param,i)=>{
     const rainTrack=i===0||i===2
     const cityGain={mor:.8,day:1.25,sun:1.1,night:1}
     const gain=rainTrack&&period!=="night"?0:i===1?cityGain[period]:1
     param.setTargetAtTime(levels[i]*gain,now,.38)
   })
 }}
}

export function Studio({room,label,children,lang="pt"}:{lang?:"pt"|"en"|"es",room:string,label:string,children:React.ReactNode}){
 const t=(pt:string,en:string,es:string)=>lang==="pt"?pt:lang==="en"?en:es
const grade = [
[t("Fundamentos e desafios de IA", "AI fundamentals and challenges", "Fundamentos y desafíos de la IA"),t("Sensores e sistemas computacionais", "Sensors and computer systems", "Sensores y sistemas informáticos"),t("Ciência e modelagem de dados", "Data science and modeling", "Ciencia y modelado de datos"),t("Aprendizado de máquina e otimização", "Machine learning and optimization", "Aprendizaje automático y optimización"),t("Segurança cibernética aplicada à IA", "Cybersecurity for AI", "Ciberseguridad aplicada a la IA"),t("Serviços cognitivos na nuvem", "Cloud cognitive services", "Servicios cognitivos en la nube"),t("Redes neurais profundas e algoritmos genéticos", "Deep neural networks and genetic algorithms", "Redes neuronales profundas y algoritmos genéticos"),t("Lógica e algoritmos em Python", "Logic and algorithms in Python", "Lógica y algoritmos en Python"),t("Estatística com R e Python", "Statistics with R and Python", "Estadística con R y Python"),t("Sociedade e sustentabilidade", "Society and sustainability", "Sociedad y sostenibilidad")],
[t("IA generativa e redes avançadas", "Generative AI and advanced networks", "IA generativa y redes avanzadas"),t("Interfaces web e aplicativos móveis", "Web interfaces and mobile apps", "Interfaces web y aplicaciones móviles"),t("Visão computacional", "Computer vision", "Visión artificial"),t("Robótica, IoT e IA embarcada", "Robotics, IoT and embedded AI", "Robótica, IoT e IA integrada"),t("IA e computação quântica", "AI and quantum computing", "IA y computación cuántica"),t("Clusters, arquiteturas neuromórficas e supercomputação", "Clusters, neuromorphic architectures and supercomputing", "Clústeres, arquitecturas neuromórficas y supercomputación"),t("Linguagem natural, chatbots e agentes virtuais", "Natural language, chatbots and virtual agents", "Lenguaje natural, chatbots y agentes virtuales"),t("Automação robótica de processos", "Robotic process automation", "Automatización robótica de procesos"),t("Governança de IA e análise de negócios", "AI governance and business analytics", "Gobernanza de la IA y análisis empresarial")]
]
 const base=lang==="pt"?"":"/"+lang
 useEffect(()=>{document.documentElement.lang=lang==="pt"?"pt-BR":lang},[lang])
 const standalone=room==="blog"||room==="recruit"
 const order=["projects","about","ai-lab","experience","tech","github","cv","contact"]
 const idx=order.indexOf(room)
 const [paused,setPaused]=useState(false)
 const openGuide=(detail?:"projects"|"profile")=>window.dispatchEvent(new CustomEvent("ai-assistant:open",{detail}))
 const current=useLocalPeriod()
 const period=current??"night"
 const suffix=period==="night"?"":"-"+period
 const fx=<Atmosphere period={period} room={room} paused={paused}/>
 const motion=paused?t("Animar cenário","Play animation","Animar escena"):t("Pausar cenário","Pause animation","Pausar escena")
 const cover=room==="home", menu=room==="portfolio"
 const study=["portfolio","about","experience","cv","contact"].includes(room)
 const focus=useRef<HTMLDivElement>(null)
 useEffect(()=>{panel.current?.close();focus.current?.focus({preventScroll:true})},[room])
 const scene=useRef<HTMLElement>(null)
 const panel=useRef<HTMLDialogElement>(null)
 const settings=useRef<HTMLDialogElement>(null)
 const mix=useRef<ReturnType<typeof makeMix>|null>(null)
 const [music,setMusic]=useState(90)
 const [background,setBackground]=useState(55)
 const mixTitle=t("Ajustar som","Sound settings","Ajustar sonido")
 const description=period!=="night"?(
 ["about","experience"].includes(room)?t("Cidade e vinil","City and vinyl","Ciudad y vinilo"):
 ["projects","github","ai-lab","tech"].includes(room)?t("Cidade e teclado","City and typing","Ciudad y teclado"):
 t("Sons da cidade","City sounds","Sonidos de la ciudad")):room==="about"||room==="experience"?t("Chuva e vinil","Rain and vinyl","Lluvia y vinilo"):
 ["projects","github","ai-lab","tech"].includes(room)?t("Chuva e teclado","Rain and typing","Lluvia y teclado"):
 t("Chuva e cidade","Rain and city","Lluvia y ciudad")
 const audio=useRef<AudioContext|null>(null)
 const [playing,setPlaying]=useState(false)
 const [failed,setFailed]=useState(false)
 useEffect(()=>{
   const vis=()=>{if(document.hidden){audio.current?.suspend().catch(()=>{});setPlaying(false)}}
   document.addEventListener("visibilitychange",vis)
   return ()=>{document.removeEventListener("visibilitychange",vis);void audio.current?.close();audio.current=null;mix.current=null}
 },[])
 async function toggle(){
   try{
    const ac=audio.current??(audio.current=new AudioContext())
    if(playing)await ac.suspend()
    else {await ac.resume();mix.current??=makeMix(ac)}
    setPlaying(!playing);setFailed(false)
   }catch{setFailed(true)}
 }
 useEffect(()=>{
   if(playing)mix.current?.adjust(room,music,background,period)
 },[room,music,background,playing,period])
 useEffect(()=>{
   const ac=audio.current
   if(!playing||!ac||!mix.current)return
   const piano=mix.current.piano
   const out=ac.createGain()
   out.gain.value=.25;out.connect(piano)
   const echo=ac.createDelay(),wet=ac.createGain()
   echo.delayTime.value=.41;wet.gain.value=.18;out.connect(echo).connect(wet).connect(piano)
   let bar=0
   function phrase(c:AudioContext){
     const notes=[[50,57,64,66,69,64],[45,52,61,64,71,69],[47,54,62,66,64,61],[43,50,59,62,69,57]][bar++%4]
     notes.forEach((n,i)=>{
       const t=c.currentTime+i*.68+.04
       for(const [h,a] of [[1,.29],[2,.045],[3,.015]]){
         const o=c.createOscillator(),v=c.createGain()
         o.frequency.value=440*Math.pow(2,(n-69)/12)*h
         v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(a,t+.035);v.gain.exponentialRampToValueAtTime(.0001,t+4/h)
         o.connect(v).connect(out);o.start(t);o.stop(t+4.1)
       }
     })
   }
   phrase(ac)
   const timer=window.setInterval(()=>phrase(ac),4900)
   return ()=>{clearInterval(timer);out.disconnect();wet.disconnect()}
 },[playing])
 return <main data-period={current??undefined} data-still={paused?"yes":"no"} lang={lang} data-room={room} data-art={cover?"cover":study?"study":"lab"} ref={scene} className={styles.scene+" dark"} data-cover={cover?"on":"off"} onPointerMove={e=>{
 if(paused||e.pointerType!=="mouse"||matchMedia("(prefers-reduced-motion:reduce)").matches)return
 const r=e.currentTarget.getBoundingClientRect()
 e.currentTarget.style.setProperty("--dx",((e.clientX/r.width-.5)*-14)+"px")
 e.currentTarget.style.setProperty("--dy",(((e.clientY-r.top)/r.height-.5)*-10)+"px")
 }}>
 {current&&(cover?<div className={styles.art}><Image src={`/estudio-sp${suffix}.png`} alt="" fill priority sizes="100vw" style={{objectFit:"cover"}}/>{fx}</div>:!menu?<div key={"view"+room} className={styles.window} aria-hidden="true"><div>{fx}</div></div>:<div key={"art"+room} className={styles.back}><Image alt="" src={`/ambientes${suffix}.png`} fill sizes="200vw" />{fx}</div>)}
 <div className={styles.top}>{cover?<span>São Paulo · {t("Brasil","Brazil","Brasil")}</span>:<a href={standalone?base+"/#portfolio":menu?"#home":"#portfolio"}>← {menu?t("Início","Home","Inicio"):t("Menu","Menu","Menú")}</a>}
 {!cover&&<span>{menu?t("Portfólio","Portfolio","Portafolio"):label}</span>}
 <div className={styles.controls}><button type="button" className={styles.motion} aria-label={motion} title={motion} onClick={()=>setPaused(v=>!v)}>{paused?<Play size={16}/>:<Pause size={16}/>}</button><button type="button" className={styles.motion} aria-label={mixTitle} title={mixTitle} onClick={()=>settings.current?.showModal()}><SlidersHorizontal size={16}/></button><button onClick={toggle} aria-pressed={playing}>{playing?<Volume2 size={17}/>:<VolumeX size={17}/>}{failed?t("Tentar áudio","Retry","Reintentar"):playing?t("Pausar som","Pause","Pausar"):t("Ativar som","Sound on","Activar sonido")}</button></div></div>
 <div key={room} ref={focus} tabIndex={-1} className={cover?styles.copy:menu?styles.menu:styles.detail}>
 {cover?<>
 <h1>Leandro<br/><em>Tenório<span>.</span></em></h1>
 <p>{t("Graduando em","Studying","Estudiante de")} <strong>{t("Inteligência Artificial","Artificial Intelligence","Inteligencia Artificial")}</strong> {t("na","at","en")} <strong>FIAP</strong>. {t("O curso combina machine learning, IA generativa e processamento de linguagem natural para desenvolver sistemas inteligentes.","The program combines machine learning, generative AI and natural language processing to build intelligent systems.","La carrera combina aprendizaje automático, IA generativa y procesamiento del lenguaje natural para crear sistemas inteligentes.")}</p>
 <div className={styles.actions}><a href="#portfolio">{t("Entrar no portfólio","Enter portfolio","Entrar al portafolio")} <ArrowDownRight size={18}/></a>
 <button onClick={()=>panel.current?.showModal()}>{t("Minha formação","Education","Formación")} <ArrowUpRight size={17}/></button></div>
 </>:menu?<><div className={styles.directory}><h1>Leandro <em>Tenório.</em></h1>
 <p>{t("Desenvolvo aplicações web, automações e ferramentas de IA. Aqui você pode testar minhas ideias e conhecer minha trajetória.","I build web apps, automations and AI tools. Explore my work and try my experiments.","Desarrollo aplicaciones web, automatizaciones y herramientas de IA. Explora mis proyectos y prueba mis experimentos.")}</p>
 <nav aria-label={t("Seções do portfólio","Portfolio sections","Secciones del portafolio")}>{children}</nav></div>
 <aside className={styles.guide} aria-label="Kórtex">
   <h2>Kórtex</h2>
   <small>{t("Guia do portfólio","Portfolio guide","Guía del portafolio")}</small>
   <strong>{t("O que você quer conhecer?","What would you like to explore?","¿Qué quieres conocer?")}</strong>
   <button type="button" onClick={()=>openGuide("projects")}>{t("Ver projetos de IA","Explore AI projects","Ver proyectos de IA")}<span aria-hidden="true">→</span></button>
   <button type="button" onClick={()=>openGuide("profile")}>{t("Conhecer a trajetória","Explore my background","Conocer mi trayectoria")}<span aria-hidden="true">→</span></button>
   <button type="button" onClick={()=>openGuide()}>{t("Conversar com o Kórtex","Chat with Kórtex","Hablar con Kórtex")} ↗</button>
 </aside></>:<div className="reading">{children}</div>}
 </div>
 {idx>=0&&<nav className={styles.pager} aria-label={t("Navegação","Navigation","Navegación")}><a href={"#"+order[(idx+7)%8]} aria-label={t("Seção anterior","Previous section","Sección anterior")}>←</a><span>0{idx+1} / 08</span><a href={"#"+order[(idx+1)%8]} aria-label={t("Próxima seção","Next section","Siguiente sección")}>→</a></nav>}
 {(cover||menu)&&<div className={styles.foot}><Languages/>{menu&&<a href={base+"/blog"}>Blog ↗</a>}<a href={base+"/recrutador/ia"}>{t("Para recrutadores","For recruiters","Para reclutadores")} ↗</a></div>}
 <dialog className={styles.panel} style={{maxWidth:410}} ref={settings} aria-label={mixTitle} onClick={e=>{if(e.target===settings.current)settings.current.close()}}>
 <article>
 <div className={styles.row}><span>{mixTitle}</span><button aria-label={t("Fechar","Close","Cerrar")} onClick={()=>settings.current?.close()}><X size={18}/></button></div>
 <h2 style={{fontSize:32}}>{description}</h2>
 {([["Piano",music,setMusic],[t("Ambiente","Ambience","Ambiente"),background,setBackground]] as const).map(([label,value,change])=>
 <label key={label} style={{display:"block",marginTop:18}}>{label}<span style={{float:"right",color:"#ffd39b"}}>{value}%</span>
 <input type="range" aria-label={label} min={0} max={100} value={value} onChange={e=>change(Number(e.target.value))} style={{display:"block",width:"100%",height:42,accentColor:"#ffcf91"}}/></label>)}
 <button onClick={toggle} style={{marginTop:12}}>{failed?t("Tentar áudio","Retry","Reintentar"):playing?t("Pausar som","Pause","Pausar"):t("Ativar som","Sound on","Activar sonido")}</button>
 </article></dialog>
 <dialog className={styles.panel} ref={panel} aria-labelledby="fiap-titulo" onClick={e=>{if(e.target===panel.current)panel.current.close()}}>
 <article><div className={styles.row}><span>{t("FIAP · Em andamento", "FIAP · In progress", "FIAP · En curso")}</span><button aria-label={t("Fechar formação","Close education details","Cerrar formación")} onClick={()=>panel.current?.close()}><X size={19}/></button></div>
 <h2 id="fiap-titulo">{t("Inteligência Artificial", "Artificial Intelligence", "Inteligencia Artificial")}</h2>
 <p>{t("Curso Superior de Tecnologia · 2 anos · 2.000 horas-aula", "Undergraduate technology degree · 2 years · 2,000 class hours", "Carrera tecnológica de grado superior · 2 años · 2000 horas lectivas")}</p>
 <p>{t("Minha previsão de conclusão é dezembro de 2027.", "I expect to graduate in December 2027.", "Tengo previsto graduarme en diciembre de 2027.")}</p>
 <h3>{t("O que estudo", "What I study", "Qué estudio")}</h3>
 <p>{t("O curso ensina a criar sistemas que aprendem com dados. Entre as aplicações estão assistentes que interpretam perguntas em linguagem natural e modelos que reconhecem padrões em imagens.", "The program covers systems that learn from data, including assistants that interpret natural language questions and models that recognize patterns in images.", "La carrera aborda sistemas que aprenden de los datos, como asistentes que interpretan preguntas en lenguaje natural y modelos que reconocen patrones en imágenes.")}</p>
 <p>{t("A graduação também aborda deep learning, modelos de linguagem (LLMs), automação de processos, coleta de dados com sensores (IoT) e publicação de aplicações na nuvem. Segurança e ética fazem parte dessa formação.", "I also study deep learning, large language models (LLMs), process automation, sensor data collection (IoT), cloud deployment, security and ethics.", "También estudio aprendizaje profundo, grandes modelos de lenguaje (LLM), automatización de procesos, recopilación de datos con sensores (IoT), despliegue en la nube, seguridad y ética.")}</p>
 <h3>{t("Grade de referência", "Sample curriculum", "Plan de estudios de referencia")}</h3>
 <p>{t("A FIAP divulga a matriz de 2027–2028. As disciplinas da minha turma podem variar.", "FIAP publishes the 2027–2028 curriculum. Courses for my cohort may differ.", "FIAP publica el plan de estudios de 2027–2028. Las asignaturas de mi promoción pueden variar.")}</p>
 {grade.map((lista,i)=><details key={i}><summary>{t(`${i+1}º ano · ${lista.length} disciplinas`,`Year ${i+1} · ${lista.length} courses`,`${i+1}.º año · ${lista.length} asignaturas`)}</summary><ul>{lista.map(t=><li key={t}>{t}</li>)}</ul></details>)}
 <details><summary>{t("Ferramentas e tecnologias do curso", "Tools and technologies", "Herramientas y tecnologías")}</summary><p>{t("Python, R, C/C++, React, NumPy, Pandas, scikit-learn, TensorFlow, PyTorch, Keras, OpenCV, YOLO, Streamlit, Dash, Arduino IDE, Node-RED, AWS e Oracle Academy.", "Python, R, C/C++, React, NumPy, pandas, scikit-learn, TensorFlow, PyTorch, Keras, OpenCV, YOLO, Streamlit, Dash, Arduino IDE, Node-RED, AWS and Oracle Academy.", "Python, R, C/C++, React, NumPy, pandas, scikit-learn, TensorFlow, PyTorch, Keras, OpenCV, YOLO, Streamlit, Dash, Arduino IDE, Node-RED, AWS y Oracle Academy.")}</p></details>
 <details><summary>{t("Certificações previstas", "Planned certifications", "Certificaciones previstas")}</summary><p>{t("A FIAP prevê qualificações em Python para sistemas inteligentes, modelagem de dados para IA, desenvolvimento de sistemas embarcados e IA avançada e generativa. A emissão depende do desempenho acadêmico e ocorre ao fim do ano letivo.", "FIAP offers qualifications in Python for intelligent systems, AI data modeling, embedded systems development, and advanced and generative AI. Certificates are awarded at the end of the academic year based on academic performance.", "FIAP ofrece certificaciones en Python para sistemas inteligentes, modelado de datos para IA, desarrollo de sistemas integrados e IA avanzada y generativa. Se otorgan al finalizar el año académico según el rendimiento.")}</p></details>
 <a href="https://www.fiap.com.br/graduacao/tecnologo/inteligencia-artificial/" target="_blank" rel="noopener noreferrer">{t("Consultar o curso na FIAP ↗", "View the program at FIAP ↗", "Consultar la carrera en FIAP ↗")}</a>
 </article></dialog>
 </main>
}