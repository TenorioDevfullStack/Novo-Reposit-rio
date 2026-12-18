import {Studio} from "./studio"
import {notFound} from "next/navigation"
import {ArrowLeft,ArrowUpRight,AudioLines,ScanSearch} from "lucide-react"
import {Languages} from "@/components/languages"
import {Results} from "@/components/blog-results"
import {blog,type Locale} from "@/lib/blog"

function resolve(lang:Locale,slug:string[]){
  const data=blog(lang)
  const post=data.posts.find(p=>p.slug===slug[0])
  if(slug.length>1||(slug.length&&!post))notFound()
  return {...data,post}
}
export function metadataFor(lang:Locale,slug:string[]){
  const {post,t,root}=resolve(lang,slug)
  const title=(post?.title||t("Blog técnico","Technical blog","Blog técnico"))+" | Leandro Tenório"
  const description=post?.intro||t("Experimentos e decisões em IA e dados.","Experiments and decisions in AI and data.","Experimentos y decisiones en IA y datos.")
  const path="/blog"+(post?"/"+post.slug:"")
  const url="https://www.leandrotenorio.site"
  return {title,description,alternates:{canonical:url+root+path,languages:{"pt-BR":url+path,en:url+"/en"+path,es:url+"/es"+path}},openGraph:{title,description,url:url+root+path,type:post?"article":"website"}}
}

export function BlogPage({lang,slug}:{lang:Locale;slug:string[]}){
  const {t,root,posts,post}=resolve(lang,slug)
  const home=root||"/"
  const list=root+"/blog"
  const next=posts.find(p=>p!==post)!
  const heading=t("Blog técnico","Technical blog","Blog técnico")
  return <Studio lang={lang} room="blog" label={heading}><div lang={lang} className="mx-auto min-h-screen max-w-5xl px-5 pb-36 pt-6 sm:px-9">
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
      <a href={home} className="inline-flex items-center gap-2 font-semibold">Leandro Tenório</a>
      <Languages/>
    </header>
    <div className={post?"mx-auto max-w-2xl":"w-full"}>
      {post&&<a className="my-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline" href={post?list:home+"#portfolio"}><ArrowLeft size={16}/>{post?heading:t("Portfólio","Portfolio","Portafolio")}</a>}
      {post?<article>
        <p className="eyebrow">{post.project} · {post.tag}</p>
        <h1 className="my-5 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{post.title}</h1>
        <p className="text-xl leading-relaxed text-muted-foreground">{post.intro}</p>
        <p className="mt-6 border-b border-border pb-6 text-sm text-muted-foreground">Leandro Tenório · <time dateTime="2026-12-15">{t("15 de dezembro de 2026","December 15, 2026","15 de diciembre de 2026")}</time></p>
        <h2 className="mt-9 text-2xl font-semibold tracking-tight">{post.first}</h2>
        {post.paragraphs.map(p=><p key={p} className="mt-5 text-lg leading-8">{p}</p>)}
        <Results search={post.tag==="RAG"}/>
        <h2 className="text-2xl font-semibold tracking-tight">{post.second}</h2>
        {post.findings.map(p=><p key={p} className="mt-5 text-lg leading-8">{p}</p>)}
        <div className="my-8 flex flex-wrap gap-3">
          <a href={post.source} target="_blank" rel="noopener noreferrer" className="btn-ghost">{post.sourceLabel}<ArrowUpRight size={16}/></a>
          <a href={home+"#projeto-"+post.hash} className="btn-primary">{t("Explorar projeto","Explore project","Ver proyecto")}</a>
        </div>
        <a href={list+"/"+next.slug} className="block border-t border-border pt-6 text-xl font-semibold hover:text-primary"><span className="eyebrow mb-3 block">{t("Leia também","Read next","Sigue leyendo")}</span>{next.title} ↗</a>
      </article>:<>
        <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">{heading}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t("O que os testes dos meus projetos mostram, onde falham e o que eu investigaria a seguir.","What my project tests show, where they fall short and what I would investigate next.","Qué muestran las pruebas de mis proyectos, dónde fallan y qué investigaría después.")}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {posts.map((p,i)=>{const Icon=i?AudioLines:ScanSearch
            return <a key={p.slug} href={list+"/"+p.slug} className="card-surface card-hover group flex flex-col gap-5 p-6 sm:p-8">
              <div className="flex items-center justify-between"><span className="rounded-2xl bg-secondary p-4 text-primary"><Icon size={30}/></span><span className="chip">{p.tag}</span></div>
              <p className="eyebrow">{p.project}</p>
              <h2 className="text-balance text-2xl font-semibold tracking-tight group-hover:text-primary">{p.title}</h2>
              <p className="leading-relaxed text-muted-foreground">{p.intro}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-2 font-semibold text-primary">{t("Ler artigo","Read article","Leer artículo")}<ArrowUpRight size={16}/></span>
            </a>
          })}
        </div>
      </>}
    </div>
  </div></Studio>
}