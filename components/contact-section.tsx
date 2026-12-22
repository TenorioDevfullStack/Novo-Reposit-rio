"use client"

import { useCopy } from "./languages"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Copy, Github, Linkedin, Mail, PhoneCall, Send } from "lucide-react"
import { z } from "zod"
import { toast } from "sonner"
import { useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { SectionHead } from "@/components/section-head"
import { contactInfo } from "@/lib/nav"

function useContactSchema(){
  const tr=useCopy()
  return z.object({
  name: z.string().min(2, tr("Digite seu nome","Enter your name","Escribe tu nombre")),
  email: z.string().email(tr("E-mail inválido","Invalid email address","Correo no válido")),
  message: z.string().min(10, tr("Mensagem muito curta","Please enter at least 10 characters","Escribe al menos 10 caracteres")),
  website: z.string().optional(),
})

}
type ContactValues = z.infer<ReturnType<typeof useContactSchema>>

export function ContactSection() {
  const tr=useCopy()
  const contactSchema=useContactSchema()
  const { ref, isVisible } = useScrollAnimation()
  const email = contactInfo.email
  const phoneDisplay = contactInfo.phoneDisplay
  const phoneTel = contactInfo.phoneTel

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", website: "" },
  })

  const openMailto = (values: ContactValues) => {
    const subject = encodeURIComponent(tr("Contato","Contact","Contacto")+" — "+values.name)
    const body = encodeURIComponent(`${values.message}\n\n—\n${values.name} (${values.email})`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  const onSubmit = async (values: ContactValues) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })

      const data = (await res.json().catch(() => null)) as null | { ok?: boolean; error?: string }

      if (res.ok && data?.ok) {
        toast.success(tr("Mensagem enviada!","Message sent!","¡Mensaje enviado!"), { description: tr("Se não aparecer, verifique Spam/Enviados.","Thank you for reaching out.","Gracias por escribir.") })
        form.reset()
        return
      }

      if (data?.error?.includes("Missing env") || data?.error === "email_not_configured") {
        toast.error(tr("Servidor de e-mail não configurado","Email service unavailable","Servicio de correo no disponible"), {
          description: tr("Vou abrir seu aplicativo de e-mail.","Opening your email app.","Se abrirá tu aplicación de correo."),
        })
      } else {
        toast.error(tr("Não consegui enviar automaticamente. Abrindo seu e-mail…","Could not send. Opening your email app…","Error al enviar. Abriendo el correo…"))
      }

      openMailto(values)
    } catch {
      toast.error(tr("Falha ao enviar. Abrindo seu e-mail…","Could not send. Opening your email app…","Error al enviar. Abriendo el correo…"))
      openMailto(values)
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      toast.success(tr("E-mail copiado","Email copied","Correo copiado"), { description: email })
    } catch {
      toast.error(tr("Não foi possível copiar o e-mail","Could not copy email","No se pudo copiar el correo"))
    }
  }

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(phoneDisplay)
      toast.success(tr("Telefone copiado","Phone number copied","Teléfono copiado"), { description: phoneDisplay })
    } catch {
      toast.error(tr("Não foi possível copiar o telefone","Could not copy phone number","No se pudo copiar el teléfono"))
    }
  }

  return (
    <section ref={ref} id="contact" className="relative scroll-mt-20 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div
        className={`mx-auto max-w-6xl space-y-8 transition-all duration-700 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <SectionHead
          index="06"
          label={tr("Contato","Contact","Contacto")}
          title={
            <>
              <span className="gradient-text">{tr("Vamos conversar","Get in touch","Hablemos")}</span>
            </>
          }
          subtitle={tr("Vaga, colaboração, projeto ou troca de ideias sobre dados e IA — meus canais estão abertos.","Let’s discuss opportunities, projects and collaborations.","Hablemos de oportunidades, proyectos y colaboraciones.")}
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="card-surface p-6 sm:p-8">
            <p className="eyebrow mb-5">{tr("Canais diretos","Direct contact","Contacto directo")}</p>
            <div className="flex flex-col gap-3">
              <a href={`mailto:${email}`} className="btn-primary group justify-start">
                <Mail size={16} />
                {tr("Enviar e-mail","Send email","Enviar correo")}
                <Send size={14} className="ml-auto transition-transform group-hover:translate-x-1" />
              </a>
              <div className="grid grid-cols-2 gap-3">
                <Button type="button" variant="outline" className="justify-center gap-2 rounded-full text-xs" onClick={copyEmail}>
                  <Copy size={14} />
                  {tr("Copiar e-mail","Copy email","Copiar correo")}
                </Button>
                <Button asChild variant="outline" className="justify-center gap-2 rounded-full text-xs">
                  <a href={`tel:${phoneTel}`} aria-label={tr("Ligar para ","Call ","Llamar a ")+phoneDisplay}>
                    <PhoneCall size={14} />
                    {phoneDisplay}
                  </a>
                </Button>
              </div>
              <Button type="button" variant="outline" className="justify-center gap-2 rounded-full text-xs" onClick={copyPhone}>
                <Copy size={14} />
                {tr("Copiar telefone","Copy number","Copiar teléfono")}
              </Button>
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <p className="eyebrow mb-3">{tr("Redes","Social links","Redes")}</p>
              <div className="flex gap-3">
                {[
                  { name: "GitHub", href: contactInfo.github, icon: Github },
                  { name: "LinkedIn", href: contactInfo.linkedin, icon: Linkedin },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-primary"
                    aria-label={social.name}
                    title={social.name}
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="card-surface p-6 sm:p-8">
            <p className="eyebrow mb-5">{tr("Envie uma mensagem","Send a message","Envía un mensaje")}</p>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
                  <FormField
                    control={form.control}
                    name="website"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Website</FormLabel>
                        <FormControl>
                          <Input
                            autoComplete="new-password"
                            tabIndex={-1}
                            placeholder="https://..."
                            data-1p-ignore="true"
                            data-lp-ignore="true"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground">{tr("Nome","Name","Nombre")}</FormLabel>
                        <FormControl>
                          <Input placeholder={tr("Seu nome","Your name","Tu nombre")} autoComplete="name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground">{tr("E-mail","Email","Correo electrónico")}</FormLabel>
                        <FormControl>
                          <Input placeholder={tr("voce@exemplo.com","you@example.com","tu@ejemplo.com")} autoComplete="email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-foreground">{tr("Mensagem","Message","Mensaje")}</FormLabel>
                      <FormControl>
                        <Textarea placeholder={tr("Escreva sua mensagem...","Write your message…","Escribe tu mensaje…")} rows={6} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <button type="submit" className="btn-primary w-full" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? <Spinner /> : <Send size={16} />}
                  {form.formState.isSubmitting ? tr("Enviando...","Sending…","Enviando…") : tr("Enviar mensagem","Send message","Enviar mensaje")}
                </button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  )
}
