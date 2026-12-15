"use client";

import { useLanguage, useCopy } from "@/components/languages"
import { useState, useRef, useEffect } from "react";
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

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("ai-assistant:open", handleOpen);
    return () => window.removeEventListener("ai-assistant:open", handleOpen);
  }, []);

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

  const ask = async (input:string) => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", parts: userMsg }]);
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

  return (
    <div className="fixed bottom-10 right-5 z-50 flex flex-col items-end gap-4 pointer-events-none sm:right-6">
      {/* Janela do Chat */}
      <div
        className={`
          w-[min(400px,calc(100vw-2.5rem))] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 origin-bottom-right flex flex-col pointer-events-auto
          ${isOpen ? "scale-100 opacity-100 translate-y-0 mb-2" : "scale-95 opacity-0 translate-y-10 pointer-events-none h-0 mb-0"}
        `}
        style={{ maxHeight: "570px", height: "calc(100dvh - 145px)" }}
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
          {messages.length>0 && <button type="button" disabled={isLoading} onClick={()=>setMessages([])} className="text-xs font-medium text-primary">{tr("Limpar","Clear","Borrar")}</button>}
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
            <div className="min-h-full flex flex-col items-center justify-center text-center text-muted-foreground p-1 space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Bot size={24} className="text-primary" />
              </div>
              <div>
                <p className="font-display font-semibold text-foreground">{tr("Olá! Sou o Kórtex","Hi, I’m Kórtex","Hola, soy Kórtex")}</p>
                <p className="text-xs mt-1">
                  {tr("Explore os projetos e consulte as fontes. As perguntas podem ser enviadas à Groq. Evite dados pessoais.","Explore the projects and their sources. Questions may be sent to Groq. Avoid personal information.","Explora los proyectos y sus fuentes. Las preguntas pueden enviarse a Groq. Evita los datos personales.")}
                </p>
              </div>
              {[tr("Quais projetos usam RAG?","Which projects use RAG?","¿Qué proyectos usan RAG?"), tr("Qual foi a participação no Ouvido de Máquina?","What was Leandro’s role in Ouvido de Máquina?","¿Cuál fue el papel de Leandro en Ouvido de Máquina?"), tr("Quais projetos têm GitHub?","Which projects are on GitHub?","¿Qué proyectos están en GitHub?"), tr("Onde testar o AI Lab?","Where can I try AI Lab?","¿Dónde puedo probar AI Lab?")].map(q=><button type="button" key={q} onClick={()=>void ask(q)} className="w-full rounded-xl border border-border px-3 py-2 text-left text-xs font-medium text-foreground hover:border-primary hover:bg-secondary">{q}</button>)}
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
                    <a className="hover:underline" href={s.href.startsWith("#") ? (lang==="pt"?"/":"/"+lang)+s.href : s.href} onClick={()=>setIsOpen(false)}>{s.title} ↗</a>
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
      {showLauncher && (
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
            {!isOpen && (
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
