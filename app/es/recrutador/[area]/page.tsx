import International from "@/components/international"
export const metadata={title:"Leandro Tenório | Software, datos e IA",description:"Explora mis proyectos, experiencia y experimentos interactivos de IA."}
import {notFound} from "next/navigation"
export function generateStaticParams(){return ["ia","dados","full-stack"].map(area=>({area}))}
export default async function Page({params}:{params:Promise<{area:string}>}){
  const {area}=await params
  if(area!=="ia"&&area!=="dados"&&area!=="full-stack")notFound()
  return <International lang="es" area={area}/>
}
