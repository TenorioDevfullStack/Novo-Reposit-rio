import { useLanguage } from "./languages"

// Only translate the display text. Search scores refer to the original Portuguese queries.
const translations: Record<string,[string,string]> = {
  "Sobre a Empório da Música": [
    "About Empório da Música",
    "Acerca de Empório da Música"
  ],
  "Horário de Funcionamento": [
    "Opening hours",
    "Horario de atención"
  ],
  "Formas de Pagamento": [
    "Payment methods",
    "Formas de pago"
  ],
  "Política de Trocas e Devoluções": [
    "Exchanges and returns",
    "Cambios y devoluciones"
  ],
  "Política de Frete e Entregas": [
    "Shipping and delivery",
    "Envíos y entregas"
  ],
  "Promoções e Descontos": [
    "Promotions and discounts",
    "Promociones y descuentos"
  ],
  "Atendimento via WhatsApp": [
    "WhatsApp support",
    "Atención por WhatsApp"
  ],
  "Garantia": [
    "Warranty",
    "Garantía"
  ],
  "Privacidade e Proteção de Dados": [
    "Privacy and data protection",
    "Privacidad y protección de datos"
  ],
  "Disposições Finais": [
    "Final provisions",
    "Disposiciones finales"
  ],
  "Capa do manual": [
    "Manual cover",
    "Portada del manual"
  ],
  "Missão": [
    "Mission",
    "Misión"
  ],
  "Dados da Empresa": [
    "Company details",
    "Datos de la empresa"
  ],
  "Regras de Parcelamento": [
    "Installment terms",
    "Condiciones de pago en cuotas"
  ],
  "Direito de Arrependimento (Compras Online)": [
    "Right of withdrawal for online purchases",
    "Derecho de desistimiento en compras en línea"
  ],
  "Trocas por Defeito": [
    "Exchanges for defects",
    "Cambios por defectos"
  ],
  "Trocas por Preferência": [
    "Exchanges by preference",
    "Cambios por preferencia"
  ],
  "Itens Não Elegíveis para Troca": [
    "Items excluded from exchanges",
    "Artículos excluidos de cambios"
  ],
  "Entregas na Região Metropolitana de Campo Grande": [
    "Delivery in Greater Campo Grande",
    "Entregas en el área metropolitana de Campo Grande"
  ],
  "Entregas para Outras Cidades": [
    "Delivery to other cities",
    "Entregas en otras ciudades"
  ],
  "Código de Rastreamento": [
    "Tracking code",
    "Código de seguimiento"
  ],
  "Tipos de Promoção": [
    "Types of promotions",
    "Tipos de promociones"
  ],
  "Regras de Promoções": [
    "Promotion rules",
    "Reglas de las promociones"
  ],
  "Diretrizes de Atendimento": [
    "Service guidelines",
    "Pautas de atención"
  ],
  "Fluxo de Atendimento Padrão": [
    "Standard service process",
    "Proceso habitual de atención"
  ],
  "Situações Especiais": [
    "Special cases",
    "Casos especiales"
  ],
  "Garantia Legal": [
    "Statutory warranty",
    "Garantía legal"
  ],
  "Garantia do Fabricante": [
    "Manufacturer’s warranty",
    "Garantía del fabricante"
  ],
  "O que Não Cobre a Garantia": [
    "Warranty exclusions",
    "Exclusiones de la garantía"
  ],
  "No sábado consigo ir à loja depois do almoço?": [
    "Can I visit the store on Saturday afternoon?",
    "¿Puedo ir a la tienda el sábado por la tarde?"
  ],
  "Que objetivo a empresa tem para os músicos da região?": [
    "What is the company’s goal for local musicians?",
    "¿Qué objetivo tiene la empresa para los músicos de la región?"
  ],
  "Qual é a razão social que aparece no cadastro?": [
    "What is the registered company name?",
    "¿Qué razón social figura en el registro?"
  ],
  "Quais meios vocês aceitam para quitar a compra?": [
    "What payment methods do you accept?",
    "¿Qué formas de pago aceptan?"
  ],
  "Em seis vezes, qual o menor valor que pode ficar cada parcela?": [
    "What is the minimum payment if I pay in six installments?",
    "¿Cuál es el importe mínimo de cada cuota si pago en seis cuotas?"
  ],
  "O instrumento chegou da internet e mudei de ideia. Quem banca a volta?": [
    "I changed my mind after receiving an online order. Who pays for the return?",
    "Cambié de opinión tras recibir mi pedido en línea. ¿Quién paga la devolución?"
  ],
  "Comprei faz duas semanas e veio com defeito de fábrica. Consigo outro?": [
    "I bought an instrument two weeks ago and it has a manufacturing defect. Can I exchange it?",
    "Compré un instrumento hace dos semanas y tiene un defecto de fábrica. ¿Puedo cambiarlo?"
  ],
  "Ganhei o modelo azul mas queria o vermelho. Dá para mudar a cor?": [
    "I received the blue model but wanted red. Can I exchange it?",
    "Me regalaron el modelo azul, pero quería el rojo. ¿Puedo cambiarlo?"
  ],
  "A boquilha que levei entra nas exceções de troca?": [
    "Is my mouthpiece excluded from exchanges?",
    "¿Está mi boquilla entre las excepciones a la política de cambios?"
  ],
  "Quanto custa mandar de motoboy um pedido de 300 reais em Campo Grande?": [
    "How much is motorcycle delivery for a R$300 order in Campo Grande?",
    "¿Cuánto cuesta el envío en moto de un pedido de 300 reales en Campo Grande?"
  ],
  "Moro em outra cidade. Posso escolher entre PAC e Sedex?": [
    "I live in another city. Can I choose between PAC and Sedex?",
    "Vivo en otra ciudad. ¿Puedo elegir entre PAC y Sedex?"
  ],
  "Depois que o pacote sai, onde recebo o código para acompanhar?": [
    "Where will I receive the tracking code once my order ships?",
    "¿Dónde recibiré el código de seguimiento cuando envíen el pedido?"
  ],
  "Em que época do ano tem campanha de aniversário?": [
    "When is the anniversary sale?",
    "¿Cuándo se celebra la promoción de aniversario?"
  ],
  "Se o preço já baixou na promoção ainda ganho os cinco por cento no PIX?": [
    "Can I still get 5% off with Pix on a sale item?",
    "¿También recibo un 5 % de descuento con Pix si el producto ya está en oferta?"
  ],
  "Quanto tempo o atendente pode levar para responder durante o expediente?": [
    "How long can a reply take during business hours?",
    "¿Cuánto pueden tardar en responder en horario de atención?"
  ],
  "Qual é a sequência de passos de uma conversa com o cliente?": [
    "What steps should staff follow in a customer conversation?",
    "¿Qué pasos debe seguir el equipo al conversar con un cliente?"
  ],
  "O que a equipe deve oferecer quando o modelo saiu de linha?": [
    "What should staff offer if a model has been discontinued?",
    "¿Qué debe ofrecer el equipo si un modelo ya no se fabrica?"
  ],
  "Onde descubro quanto tempo a marca cobre meu instrumento?": [
    "Where can I check the length of the manufacturer’s warranty?",
    "¿Dónde puedo consultar la duración de la garantía del fabricante?"
  ],
  "A cobertura vale se eu deixar o instrumento cair?": [
    "Am I covered if I drop the instrument?",
    "¿La garantía cubre una caída accidental del instrumento?"
  ],
  "Quero que apaguem meus dados pessoais. Como faço o pedido?": [
    "How do I request deletion of my personal data?",
    "¿Cómo solicito la eliminación de mis datos personales?"
  ]
}
export function useReportCopy(){
 const lang=useLanguage()
 return (original:string)=>lang==="pt"?original:translations[original]?.[lang==="en"?0:1]??original
}
