import International from "@/components/international"
export const metadata={title:"Leandro Tenório | Software, data and AI",description:"Explore my projects, work experience and interactive AI experiments."}
import {notFound} from "next/navigation"
export function generateStaticParams(){return ["ia","dados","full-stack"].map(area=>({area}))}
export default async function Page({params}:{params:Promise<{area:string}>}){
  const {area}=await params
  if(area!=="ia"&&area!=="dados"&&area!=="full-stack")notFound()
  return <International lang="en" area={area}/>
}
