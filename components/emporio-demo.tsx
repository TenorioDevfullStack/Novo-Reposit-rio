"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"

import { useCopy } from "./languages"

export function EmporioDemo() {
  const tr = useCopy()
  const runs = [
    {
      label: tr("Catálogo", "Catalog", "Catálogo"), question: tr("Tem Ohana CK-20 por até 500 reais?", "Do you have an Ohana CK-20 for up to R$500?", "¿Tienen un Ohana CK-20 por un máximo de 500 reales?"),
      tool: "search_offers", source: tr("SQLite · produto 121", "SQLite · product 121", "SQLite · producto 121"),
      result: tr("R$ 439,20 sem frete", "R$439.20 before shipping", "439,20 reales sin envío"),
      detail: tr("Ohana CK-20 Concert Natural. O desconto de 20% sobre R$ 549,00 colocou o instrumento dentro do orçamento. O catálogo do desafio registrava 6 unidades.", "Ohana CK-20 Concert Natural. A 20% discount on R$549 brought it within budget. The sample catalog listed six units.", "Ohana CK-20 Concert Natural. Con un descuento del 20 % sobre 549 reales, el precio quedó dentro del presupuesto. El catálogo de prueba indicaba seis unidades."),
      file: "01_catalogo.md",
    },
    {
      label: tr("Devolução", "Returns", "Devoluciones"), question: tr("Posso devolver uma compra online? Qual o prazo e quem paga o frete de devolução?", "Can I return an online order? How long do I have and who pays for return shipping?", "¿Puedo devolver una compra en línea? ¿Qué plazo tengo y quién paga el envío de la devolución?"),
      tool: "search_policies", source: tr("Manual da loja fictícia · seção 4.1, página 4", "Fictional store manual · section 4.1, page 4", "Manual de la tienda ficticia · sección 4.1, página 4"),
      result: tr("Até 7 dias após o recebimento", "Within 7 days of delivery", "Hasta 7 días después de recibir el pedido"),
      detail: tr("O agente recuperou o trecho que atribui à loja o custo do frete e informa as condições para a devolução.", "The agent found the return conditions and confirmed that the store pays for return shipping.", "El agente encontró las condiciones de devolución y confirmó que la tienda paga el envío."),
      file: "02_devolucao.md",
    },
    {
      label: tr("Frete", "Shipping", "Envío"), question: tr("Meu pedido totaliza 500 reais sem frete, para entrega na região metropolitana de Campo Grande/MS. Quanto fica o frete?", "My order is R$500 before shipping. How much is delivery to the Campo Grande metropolitan area?", "Mi pedido suma 500 reales sin envío. ¿Cuánto cuesta la entrega en el área metropolitana de Campo Grande?"),
      tool: "quote_shipping", source: tr("Manual da loja fictícia · seção 5.1, página 4", "Fictional store manual · section 5.1, page 4", "Manual de la tienda ficticia · sección 5.1, página 4"),
      result: tr("Confirmar a taxa com a equipe", "Check the fee with the team", "Confirmar la tarifa con el equipo"),
      detail: tr("O manual só define valores abaixo e acima de R$ 500. O agente deixou o frete em aberto e encaminhou a dúvida.", "The manual only covers orders below or above R$500. The agent left the amount open and referred the question to the team.", "El manual solo contempla importes inferiores o superiores a 500 reales. El agente dejó la tarifa pendiente y trasladó la consulta al equipo."),
      file: "04_frete_limite.md",
    },
  ]

  const [index, select] = useState(0)
  const run = runs[index]
  return (
    <section id="demo-emporio" aria-label={tr("Demonstração do Empório da Música AI","Empório da Música AI demo","Demostración de Empório da Música AI")} className="min-w-0 scroll-mt-24 rounded-2xl bg-slate-950 p-5 text-slate-100 sm:p-7">
      <p className="mb-4 text-sm font-semibold">{tr("Demonstração com execuções registradas", "Demo based on recorded runs", "Demostración con ejecuciones registradas")}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label={tr("Escolher consulta","Choose a question","Elige una consulta")}>
        {runs.map((item, i) => (
          <button type="button" key={item.label} aria-pressed={i === index} onClick={() => select(i)}
            className="rounded-full border border-slate-600 px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-white aria-pressed:border-indigo-200 aria-pressed:bg-indigo-100 aria-pressed:text-indigo-950">
            {item.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-5">
        <blockquote className="text-lg font-semibold leading-snug">“{run.question}”</blockquote>
        <div className="my-4 border-y border-white/15 py-3">
          <code className="text-sm text-indigo-200">{run.tool}</code>
          <p className="mt-1 text-xs text-slate-300">{run.source}</p>
        </div>
        <p className="text-xl font-semibold tracking-tight">{run.result}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{run.detail}</p>
        <a href={`https://github.com/TenorioDevfullStack/emporio-musica-ai/blob/main/examples/${run.file}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-200 underline underline-offset-4">{tr("Ler registro original", "Read original log (Portuguese)", "Ver registro original (portugués)")} <ArrowUpRight size={14} /></a>
      </div>
    </section>
  )
}
