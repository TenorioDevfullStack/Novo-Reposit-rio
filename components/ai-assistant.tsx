"use client";

import { useLanguage, useCopy } from "@/components/languages"
import { useState, useRef, useEffect } from "react";
import {projects,projectHash} from "@/lib/portfolio-projects"
import { Bot, Send, X, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { chatWithGroq } from "@/app/actions/chat";

type Message = {
  role: "user" | "model";
  parts: string;
  sources?: {title:string;href:string;github?:string}[];
  local?: boolean;
};

type AiAssistantProps = {
  showLauncher?: boolean;
};

export function AiAssistant({ showLauncher = true }: AiAssistantProps) {
  const lang=useLanguage()
  const tr=useCopy()
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const hintDismissed = useRef(false);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);



  // Attention hint: surfaces a little while after load so users notice Kórtex.
  useEffect(() => {
    if (isOpen) {
      hintDismissed.current = true;
      setShowHint(false);
      return;
    }
    if (hintDismissed.current) return;
    const show = window.setTimeout(() => setShowHint(true), 2600);
    const hide = window.setTimeout(() => setShowHint(false), 14000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [isOpen]);

  const toggleChat = () => {
    hintDismissed.current = true;
    setShowHint(false);
    setIsOpen((v) => !v);
  };

  const dismissHint = () => {
    hintDismissed.current = true;
    setShowHint(false);
  };

  const base=lang==="pt"?"/":"/"+lang
  const section=(title:string,id:string)=>({title,href:"#"+id})
  const project=(title:string)=>section(title,projectHash(title).slice(1))
  const lab=section("AI Lab","ai-lab")
  const profile=section(tr("Perfil e formação","Profile & education","Perfil y formación"),"about")
  const cv=section(tr("Currículo","Résumé","Currículum"),"cv")
  const contact=section(tr("Contato","Contact","Contacto"),"contact")
  const career=section(tr("Trajetória","Experience","Trayectoria"),"experience")
  const tech=section(tr("Tecnologias","Technologies","Tecnologías"),"tech")
  const list=section(tr("Galeria de projetos","Project gallery","Galería de proyectos"),"projects")
  const tours=[
    {name:tr("Conhecer projetos de IA","Explore AI projects","Explorar proyectos de IA"),intro:tr("Comece pelo agente que consulta o manual de uma loja. Depois, veja o atendimento por WhatsApp e experimente o laboratório.","Start with a retail agent, then explore WhatsApp support and the lab.","Empieza con un agente de tienda, sigue con WhatsApp y prueba el laboratorio."),steps:[project("Empório da Música AI"),project("SmartDev AI"),lab]},
    {name:tr("Explorar dados e machine learning","Explore data & ML","Explorar datos y ML"),intro:tr("Compare a análise do som de bombas, a previsão de consumo elétrico e a estimativa de preços de imóveis.","Explore pump audio, power forecasting and property prices.","Explora el sonido de bombas, el consumo eléctrico y los precios inmobiliarios."),steps:[project("Ouvido de Máquina"),project("Energy Intelligence AI"),project("SmartPrice AI")]},
    {name:tr("Ver automação e IoT","See automation & IoT","Ver automatización e IoT"),intro:tr("Veja como uma leitura simulada vira um alerta na nuvem. Depois, explore publicações automáticas e a bancada virtual.","Follow sensor data to a cloud alert, then explore automation and simulation.","Sigue una lectura hasta la nube y explora automatización y simulación."),steps:[project("FarmTech Solutions — Fase 7"),project("Radar Shopee"),project("Bancada de Comandos")]},
    {name:tr("Explorar aplicações web","Explore web apps","Explorar aplicaciones web"),intro:tr("Explore um mapa de São Paulo, uma loja virtual e um sistema para equipes de manutenção.","Explore a city map, an online store and an inventory app.","Explora un mapa, una tienda y una aplicación de inventario."),steps:[project("Onde Descartar SP"),project("Vitrine"),project("StockManager")]},
    {name:tr("Avaliar o perfil profissional","Review professional profile","Evaluar el perfil profesional"),intro:tr("Conheça a formação e a trajetória de Leandro, consulte o currículo e veja como entrar em contato.","Explore Leandro’s background, experience, résumé and contact details.","Consulta la formación, experiencia, currículum y contacto de Leandro."),steps:[profile,career,cv,contact]}
  ]
  type Stop=typeof lab
  const [route,setRoute]=useState<Stop[]>([])
  const [step,setStep]=useState(-1)
  function guide(q:string){
    const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()
    const text=norm(q)
    const exact=tours.find(t=>t.name===q)
    if(!exact&&/^(quem|qual|quais|como|por que|o que|quanto|what|which|how|why|como|que|cual|cuanto)\b/.test(text))return null
    if(!exact&&text.split(/\s+/).length>4&&!/quero|gostaria|mostr|mostre|vamos|me lev|visitar|abr|conhecer|explor|procur|buscar|ver |recrut|recruit|reclut|show|take me|open|want|quiero|lleva|acessar|ir para/.test(text))return null
    const named=projects.find(p=>text.includes(norm(p.title).split(" — ")[0]))
    const stop=named?project(named.title):[
      [/\b(cv|curriculo|curriculum|resume)\b/,cv],[/contato|contact|linkedin|whatsapp do leandro/,contact],
      [/ai lab|laboratorio/,lab],[/formacao|educa|fiap|perfil|profile/,profile],[/trajetoria|experien|carreira/,career],
      [/tecnologias|stack|technologies/,tech],[/github/,section("GitHub","github")],
      [/blog/,{title:"Blog",href:(lang==="pt"?"":base)+"/blog"}]
    ].map(([test,destination])=>({test:test as RegExp,destination:destination as Stop})).find(x=>x.test.test(text))?.destination
    const tour=exact||(/recrut|recruit|contratar|reclut/.test(text)?tours[4]:
      /machine learning|dados|datos|data science|\bml\b|anomalia/.test(text)?tours[1]:
      /automa|iot|eletric/.test(text)?tours[2]:/web|full.?stack/.test(text)?tours[3]:
      /\b(ia|ai|rag|nlp)\b|inteligencia artificial|artificial intelligence|agente|chatbot/.test(text)?tours[0]:null)
    if(!exact&&/\?|explique|explica|conte sobre|me fale|explain|participa|contribu|funciona|usou|utiliza|diferenca/.test(text)&&!/(mostrar|mostre|leve|abrir|abra|visitar|explorar|ver |show|open|lleva)/.test(text))return null
    if(tour&&(exact||!stop||tour===tours[4]))return tour
    const target=stop||(/projetos|projects|proyectos/.test(text)?list:null)
    return target?{intro:tr("Abra diretamente o que você procura.","Open the requested destination.","Abre el destino solicitado."),steps:[target]}:null
  }
  function destination(href:string){
    if(!href.startsWith("#"))return href
    return location.pathname.replace(/\/$/,"")===base.replace(/\/$/,"")?href:base+href
  }
  const ask = async (input:string) => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", parts: userMsg }]);
    const plan=guide(userMsg)
    if(plan){
      setRoute(plan.steps);setStep(-1)
      setMessages(prev=>[...prev,{role:"model",parts:plan.intro+(plan.steps.length>1?tr(" Abra uma etapa e volte ao Kórtex para continuar."," Open a stop and return to Kórtex to continue."," Abre una etapa y vuelve a Kórtex para continuar."):""),local:true,sources:plan.steps}])
      return
    }
    setIsLoading(true);

    try {
      const response = await chatWithGroq(messages.slice(-4).map(({role,parts})=>({role,parts})), userMsg,lang);

      const responseText = response.text;

      if (response.success && responseText) {
        setMessages((prev) => [
          ...prev,
          { role: "model", parts: responseText, sources:response.sources, local:response.local },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "model",
            parts: tr("Desculpe, tive um erro ao processar. Tente novamente.","Please try again.","Vuelve a intentarlo."),
          },
        ]);
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "model", parts: tr("Erro de conexão.","Connection error.","Error de conexión.") },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handleOpen = (event:Event) => {
      setIsOpen(true)
      const topic=(event as CustomEvent).detail
      if(topic==="projects"||topic==="profile") void ask(tours[topic==="projects"?0:4].name)
    }
    window.addEventListener("ai-assistant:open",handleOpen)
    return ()=>window.removeEventListener("ai-assistant:open",handleOpen)
  })

  return (
    <div style={isOpen?{visibility:"visible"}:undefined} className="fixed bottom-10 right-5 z-50 flex flex-col items-end gap-4 pointer-events-none sm:right-6">
      {/* Janela do Chat */}
      <div inert={!isOpen}
        className={`
          w-[min(400px,calc(100vw-2.5rem))] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 origin-bottom-right flex flex-col pointer-events-auto
          ${isOpen ? "scale-100 opacity-100 translate-y-0 mb-2" : "scale-95 opacity-0 translate-y-10 pointer-events-none h-0 mb-0"}
        `}
        style={{ display:isOpen?"flex":"none",maxHeight: "570px", height: "calc(100dvh - 48px)" }}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-border bg-secondary p-3.5">
          <div className="flex items-center gap-2.5 text-primary">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Sparkles size={15} />
            </div>
            <div>
              <p className="font-display text-sm font-semibold leading-none text-foreground">Kórtex</p>
              <p className="mt-1 flex items-center gap-1.5 text-[11px] leading-none text-muted-foreground">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" /> {tr("Guia do portfólio","Portfolio guide","Guía del portafolio")}
              </p>
            </div>
          </div>
          {messages.length>0 && <button type="button" disabled={isLoading} onClick={()=>{setMessages([]);setRoute([]);setStep(-1)}} className="text-xs font-medium text-primary">{tr("Reiniciar","Reset","Reiniciar")}</button>}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full text-muted-foreground hover:bg-muted hover:text-primary"
            aria-label={tr("Fechar conversa","Close chat","Cerrar conversación")} onClick={() => setIsOpen(false)}
          >
            <X size={16} />
          </Button>
        </div>

        {/* Área de Mensagens */}
        <div
          className="flex-1 overflow-y-auto p-4 space-y-4 bg-background"
          role="log" ref={scrollRef}
        >
          {messages.length === 0 && (
            <div className="flex flex-col items-center text-center text-muted-foreground p-1 space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Bot size={24} className="text-primary" />
              </div>
              <div>
                <p className="font-display font-semibold text-foreground">{tr("Olá! Sou o Kórtex","Hi, I’m Kórtex","Hola, soy Kórtex")}</p>
                <p className="text-xs mt-1">
                  {tr("Escolha um roteiro ou diga o que quer conhecer. As perguntas podem ser enviadas à Groq. Evite dados pessoais.","Explore the projects and their sources. Questions may be sent to Groq. Avoid personal information.","Explora los proyectos y sus fuentes. Las preguntas pueden enviarse a Groq. Evita los datos personales.")}
                </p>
              </div>
              {tours.map(t=>t.name).map(q=><button type="button" key={q} onClick={()=>void ask(q)} className="w-full rounded-xl border border-border min-h-11 px-3 py-2 text-left text-sm font-medium text-foreground hover:border-primary hover:bg-secondary">{q}</button>)}
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "model" && (
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <Bot size={12} className="text-primary" />
                </div>
              )}
              <div
                className={`
                  max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed
                  ${
                    msg.role === "user"
                      ? "rounded-br-sm bg-primary text-primary-foreground"
                      : "rounded-bl-sm border border-border bg-muted text-foreground"
                  }
                `}
              >
                {msg.role==="model" && msg.local!==undefined && <p className="mb-1 text-xs font-medium text-primary">{msg.local?tr("Consulta direta ao portfólio","Portfolio lookup","Consulta del portafolio"):tr("Resposta via Groq","Answer via Groq","Respuesta de Groq")}</p>}
                <span className="whitespace-pre-wrap break-words">{msg.parts}</span>
                {!!msg.sources?.length && <div className="mt-3 border-t border-border pt-2">
                  <p className="text-xs font-semibold text-muted-foreground">{tr("Fontes e atalhos","Sources and links","Fuentes y enlaces")}</p>
                  {msg.sources.map(s=><div key={s.href} className="mt-2 flex flex-wrap justify-between gap-2 text-xs font-semibold text-primary">
                    <a className="flex min-h-10 items-center hover:underline" href={destination(s.href)} onClick={()=>{const n=route.findIndex(x=>x.href===s.href);if(n>=0)setStep(n);setIsOpen(false)}}>{s.title} ↗</a>
                    {s.github && <a className="hover:underline" href={s.github} target="_blank" rel="noopener noreferrer" aria-label={tr("GitHub de ","GitHub · ","GitHub de ")+s.title}>GitHub ↗</a>}
                  </div>)}
                </div>}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-2 justify-start">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                <Bot size={12} className="text-primary" />
              </div>
              <div className="bg-muted rounded-2xl rounded-tl-sm px-3 py-2 flex items-center">
                <Loader2
                  size={14}
                  className="animate-spin text-muted-foreground"
                />
              </div>
            </div>
          )}
        </div>

        {route.length>1&&step>=0&&<div className="shrink-0 border-t border-border bg-secondary px-4 py-2 text-xs text-primary">
         {step+1<route.length?<a className="flex min-h-10 items-center gap-2" href={destination(route[step+1].href)} onClick={e=>{e.preventDefault();const target=e.currentTarget.href;setStep(step+1);setIsOpen(false);window.location.assign(target)}}>{tr("Continuar","Continue","Continuar")} · {step+2}/{route.length} → {route[step+1].title}</a>:<button className="min-h-10" onClick={()=>{setMessages([]);setRoute([]);setStep(-1)}}>{tr("Roteiro concluído · Escolher outro","Tour complete · Start another","Recorrido completo · Elegir otro")}</button>}
        </div>}
        {/* Input */}
        <div className="p-3 border-t border-border bg-background shrink-0">
          <form onSubmit={e=>{e.preventDefault();void ask(input)}} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label={tr("Pergunta ao Kórtex","Ask Kórtex","Pregunta a Kórtex")} maxLength={600} placeholder={tr("Pergunte sobre o portfólio…","Ask about the portfolio…","Pregunta por el portafolio…")}
              className="flex-1 h-10 text-sm bg-muted/50 border-0 focus-visible:ring-1 focus-visible:ring-primary/50"
              disabled={isLoading}
            />
            <Button
              type="submit" aria-label={tr("Enviar pergunta","Send question","Enviar pregunta")}
              size="icon"
              className="h-10 w-10 shrink-0"
              disabled={isLoading || !input.trim()}
            >
              <Send size={16} />
            </Button>
          </form>
        </div>
      </div>

      {/* Launcher — ícone flutuante (todas as telas) */}
      {showLauncher && !isOpen && (
        <div className="flex items-end gap-3">
          {/* hint bubble */}
          {showHint && !isOpen && (
            <div className="card-surface pointer-events-auto relative mb-1 max-w-[13rem] animate-fade-in px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground sm:max-w-[16rem]">
              <button
                type="button"
                onClick={dismissHint}
                aria-label={tr("Dispensar","Dismiss","Descartar")}
                className="absolute right-1.5 top-1.5 text-muted-foreground transition-colors hover:text-primary"
              >
                <X size={12} />
              </button>
              <p className="pr-3">
                {tr("Olá, sou o Kórtex. Pergunte sobre projetos, stack ou experiência.","Hi, I’m Kórtex. Ask me about projects, skills or experience.","Hola, soy Kórtex. Pregúntame por proyectos, tecnologías o experiencia.")}
              </p>
              <span className="absolute -right-1.5 bottom-3 hidden h-3 w-3 rotate-45 border-r border-t border-border bg-card lg:block" />
            </div>
          )}

          <button
            type="button"
            onClick={toggleChat}
            aria-label={isOpen ? tr("Fechar assistente Kórtex","Close Kórtex assistant","Cerrar asistente Kórtex") : tr("Abrir assistente Kórtex","Open Kórtex assistant","Abrir asistente Kórtex")}
            className="pointer-events-auto relative z-[60] flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_12px_28px_-8px_rgb(79_70_229_/_0.6)] transition-all duration-200 hover:scale-105"
          >
            {route.length>1&&step>=0?<span className="absolute -right-1 -top-2 rounded-full bg-primary px-1.5 text-xs text-primary-foreground">{step+1}/{route.length}</span>:!isOpen && (
              <>
                <span className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
                <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-background bg-accent" />
              </>
            )}
            {isOpen ? <X size={22} /> : <Bot size={24} className="relative" />}
          </button>
        </div>
      )}
    </div>
  );
}
