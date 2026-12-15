import { projects, projectHash } from "./portfolio-projects"
import { contactInfo } from "./nav"

const records = [
  ...projects.map(p => ({
    title:p.title, href:projectHash(p.title), github:p.links.github,
    tags:[p.category,...p.tags,p.title==="Empório da Música AI" ? "pgvector MiniLM busca vetorial embeddings" : ""].join(" "),
    summary:p.description,
    details:[p.longDescription,p.evidence,p.contribution && "Contribuição de Leandro: "+p.contribution,...p.highlights].filter(Boolean).join(" ")
  })),
  {title:"AI Lab",href:"#ai-lab",tags:"laboratório simulador experimentos áudio energia pgvector vetorial",summary:"O AI Lab permite testar demanda elétrica simulada, comparar sons sintéticos e avaliar buscas do Empório da Música AI.",details:"Em 20 perguntas, com até três resultados, BM25 recuperou a seção esperada em 6 casos e MiniLM com pgvector em 15. É um teste de recuperação, não de respostas finais."},
  {title:"Perfil profissional",href:"#about",tags:"recrutador contratação formação graduação curso FIAP habilidades perfil carreira junior vaga quem",summary:"Leandro Tenório estuda Inteligência Artificial na FIAP e busca vagas de Engenharia de IA Júnior em São Paulo. Trabalha com agentes, integração de APIs e análise de dados.",details:"Formação técnica em Eletrônica pela Etec Zona Sul e curso de desenvolvimento Full Stack pela OneBitCode."},
  {title:"Trajetória",href:"#experience",tags:"liderança experiência profissional emprego manutenção trabalho carreira",summary:"Leandro lidera a equipe de manutenção predial da Quality Air na Galeria Magalu. Essa rotina inspirou StockManager e Ouvido de Máquina.",details:"Acompanha ordens de serviço, inspeções e materiais."},
  {title:"Competências",href:"#tech",tags:"stack ferramentas tecnologias linguagens habilidades",summary:"O portfólio reúne Python, TypeScript, SQL, Pandas, scikit-learn, PostgreSQL, MongoDB, React, Next.js e Docker.",details:"Aplicações de machine learning, agentes de atendimento e recuperação de documentos."},
  {title:"Currículo",href:"#cv",tags:"cv download pdf baixar resume",summary:"Há versões do currículo para Engenharia de IA Júnior e Dados, em PDF e Word.",details:""},
  {title:"Contato",href:"#contact",tags:"email telefone linkedin falar contratar contato",summary:"Contato profissional pelo e-mail "+contactInfo.email+" ou pelos canais da seção Contato.",details:contactInfo.linkedin}
]

function normalize(s:string){
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim()
}
const stop=new Set("de em do da os na no as ao um se me eu te ou por que qual quais projeto projetos sobre como para uma dos das nos com tem usa usam usando utiliza utilizam trabalha mostrar mostre quero saber pode onde leandro tenorio dele ele sua seu suas seus por mais faz fez foi sao esse essa isso fale exemplo exemplos".split(" "))
function terms(s:string){
  return new Set(normalize(s).replace(/\bml\b/g,"machine learning").replace(/\bagentes\b/g,"agente").replace(/\bvetoriais\b/g,"vetorial").split(" ").filter(t=>t.length>=2&&!stop.has(t)))
}
const index=records.map(doc=>({doc,title:terms(doc.title),tags:terms(doc.tags),body:terms(doc.summary+" "+doc.details)}))
export function retrieve(question:string){
  const query=normalize(question)
  const words=terms(question)
  if(/\b(github|repositorios?|codigo fonte)\b/.test(query)&&words.size<=2 && !index.some(x=>query.includes(normalize(x.doc.title)))) return records.filter(d=>"github" in d&&d.github)
  if(/^(oi|ola|bom dia|boa tarde|boa noite|projetos|quais projetos|ia|mostre os projetos)$/.test(query))return records.filter(d=>["#about","#ai-lab","#projeto-emporio-da-musica-ai"].includes(d.href))
  const ranked=index.map(({doc,title,tags,body})=>{
    let score=0
    for(const w of words){
      const weight=w==="ai"||w==="ia"||w==="dados"||w==="de"||w==="em"||w==="do"||w==="da"||w==="os"||w==="na"||w==="no" ? 0 : 1
      score+=(["vetorial","pgvector","rag","bm25"].includes(w)?3:weight)*(title.has(w)?10:tags.has(w)?5:body.has(w)?1:0)
    }
    if((" "+query+" ").includes(" "+normalize(doc.title)+" "))score+=60
    if(/quem (e )?(o )?leandro|recrutador/.test(query)&&doc.href==="#about")score+=50
    if(/\b(projetos|portfolio)\b/.test(query)&&!score&&words.size<2&&doc.href.startsWith("#projeto-"))score=1
    return {doc,score}
  }).sort((a,b)=>b.score-a.score)
  const best=ranked[0].score
  return ranked.filter(x=>x.score>0&&x.score>=best*.35).slice(0,3).map(x=>x.doc)
}
