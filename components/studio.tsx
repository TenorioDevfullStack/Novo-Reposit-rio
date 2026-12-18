"use client"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowDownRight, ArrowUpRight, Volume2, VolumeX, X } from "lucide-react"
import styles from "./studio.module.css"

const grade = [
["Fundamentos e desafios de IA","Sensores e sistemas computacionais","Ciência e modelagem de dados","Aprendizado de máquina e otimização","Segurança cibernética aplicada à IA","Serviços cognitivos na nuvem","Redes neurais profundas e algoritmos genéticos","Lógica e algoritmos em Python","Estatística com R e Python","Sociedade e sustentabilidade"],
["IA generativa e redes avançadas","Interfaces web e aplicativos móveis","Visão computacional","Robótica, IoT e IA embarcada","IA e computação quântica","Clusters, arquiteturas neuromórficas e supercomputação","Linguagem natural, chatbots e agentes virtuais","Automação robótica de processos","Governança de IA e análise de negócios"]
]
import { Languages } from "@/components/languages"
export function Studio({room,label,children}:{room:string,label:string,children:React.ReactNode}){
 const cover=room==="home", menu=room==="portfolio"
 const study=["portfolio","about","experience","cv","contact"].includes(room)
 const focus=useRef<HTMLDivElement>(null)
 useEffect(()=>{panel.current?.close();focus.current?.focus({preventScroll:true})},[room])
 const scene=useRef<HTMLElement>(null)
 const panel=useRef<HTMLDialogElement>(null)
 const audio=useRef<AudioContext|null>(null)
 const [playing,setPlaying]=useState(false)
 const [failed,setFailed]=useState(false)
 useEffect(()=>{
   const vis=()=>{if(document.hidden){audio.current?.suspend().catch(()=>{});setPlaying(false)}}
   document.addEventListener("visibilitychange",vis)
   return ()=>{document.removeEventListener("visibilitychange",vis);void audio.current?.close();audio.current=null}
 },[])
 async function toggle(){
   try{
    const ac=audio.current??(audio.current=new AudioContext())
    if(playing)await ac.suspend()
    else await ac.resume()
    setPlaying(!playing);setFailed(false)
   }catch{setFailed(true)}
 }
 useEffect(()=>{
   const ac=audio.current
   if(!playing||!ac)return
   const out=ac.createGain()
   out.gain.value=.25;out.connect(ac.destination)
   const echo=ac.createDelay(),wet=ac.createGain()
   echo.delayTime.value=.41;wet.gain.value=.18;out.connect(echo).connect(wet).connect(ac.destination)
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
 return <main data-room={room} data-art={cover?"cover":study?"study":"lab"} ref={scene} className={styles.scene+" dark"} data-cover={cover?"on":"off"} onPointerMove={e=>{
 if(e.pointerType!=="mouse"||matchMedia("(prefers-reduced-motion:reduce)").matches)return
 const r=e.currentTarget.getBoundingClientRect()
 e.currentTarget.style.setProperty("--dx",((e.clientX/r.width-.5)*-14)+"px")
 e.currentTarget.style.setProperty("--dy",(((e.clientY-r.top)/r.height-.5)*-10)+"px")
 }}>
 {cover?<div className={styles.art}><Image src="/estudio-sp.png" alt="" fill priority sizes="100vw" style={{objectFit:"cover"}}/></div>:<div key={"art"+room} className={styles.back}><Image alt="" src="/ambientes.png" fill sizes="200vw" /></div>}
 <div className={styles.top}>{cover?<span>São Paulo · Brasil</span>:<a href={menu?"#home":"#portfolio"}>← {menu?"Início":"Menu"}</a>}
 {!cover&&<span>{menu?"Portfólio":label}</span>}
 <button onClick={toggle} aria-pressed={playing}>{playing?<Volume2 size={17}/>:<VolumeX size={17}/>}{failed?"Tentar áudio":playing?"Pausar som":"Ativar som"}</button></div>
 <div key={room} ref={focus} tabIndex={-1} className={cover?styles.copy:menu?styles.menu:styles.detail}>
 {cover?<>
 <h1>Leandro<br/><em>Tenório<span>.</span></em></h1>
 <p>Sou graduando em <strong>Inteligência Artificial</strong> na <strong>FIAP</strong>. Meu foco é aplicar machine learning, IA generativa e processamento de linguagem natural (NLP) em projetos práticos.</p>
 <div className={styles.actions}><a href="#portfolio">Entrar no portfólio <ArrowDownRight size={18}/></a>
 <button onClick={()=>panel.current?.showModal()}>Minha formação <ArrowUpRight size={17}/></button></div>
 </>:menu?<><h1>Leandro <em>Tenório.</em></h1>
 <p>Desenvolvo aplicações web, automações e ferramentas de IA. Aqui você pode testar minhas ideias e conhecer minha trajetória.</p>
 <nav aria-label="Seções do portfólio">{children}</nav></>:children}
 </div>
 {(cover||menu)&&<div className={styles.foot}><Languages/>{menu&&<a href="/blog">Blog ↗</a>}<a href="/recrutador/ia">Para recrutadores ↗</a></div>}
 <dialog className={styles.panel} ref={panel} aria-labelledby="fiap-titulo" onClick={e=>{if(e.target===panel.current)panel.current.close()}}>
 <article><div className={styles.row}><span>FIAP · Em andamento</span><button aria-label="Fechar formação" onClick={()=>panel.current?.close()}><X size={19}/></button></div>
 <h2 id="fiap-titulo">Inteligência Artificial</h2>
 <p>Curso Superior de Tecnologia · 2 anos · 2.000 horas-aula</p>
 <p>Minha previsão de conclusão é dezembro de 2027.</p>
 <h3>O que estudo</h3>
 <p>Estudo como treinar modelos em Python, identificar padrões em dados e usar redes neurais para interpretar imagens. Na área de linguagem natural, meu interesse é criar assistentes que entendam perguntas e gerem respostas.</p>
 <p>A graduação também aborda deep learning, modelos de linguagem (LLMs), automação de processos, coleta de dados com sensores (IoT) e publicação de aplicações na nuvem. Segurança e ética fazem parte dessa formação.</p>
 <h3>Grade de referência</h3>
 <p>A FIAP divulga a matriz de 2027–2028. As disciplinas da minha turma podem variar.</p>
 {grade.map((lista,i)=><details key={i}><summary>{i+1}º ano · {lista.length} disciplinas</summary><ul>{lista.map(t=><li key={t}>{t}</li>)}</ul></details>)}
 <details><summary>Ferramentas e tecnologias do curso</summary><p>Python, R, C/C++, React, NumPy, Pandas, scikit-learn, TensorFlow, PyTorch, Keras, OpenCV, YOLO, Streamlit, Dash, Arduino IDE, Node-RED, AWS e Oracle Academy.</p></details>
 <details><summary>Certificações previstas</summary><p>A FIAP prevê qualificações em Python para sistemas inteligentes, modelagem de dados para IA, desenvolvimento de sistemas embarcados e IA avançada e generativa. A emissão depende do desempenho acadêmico e ocorre ao fim do ano letivo.</p></details>
 <a href="https://www.fiap.com.br/graduacao/tecnologo/inteligencia-artificial/" target="_blank" rel="noopener noreferrer">Consultar o curso na FIAP ↗</a>
 </article></dialog>
 </main>
}