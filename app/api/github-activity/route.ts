import snapshot from "@/lib/github-snapshot.json"

export const revalidate = 7200
export const dynamic = "force-static"

async function github(path:string){
  const response=await fetch("https://api.github.com/"+path,{
    headers:{Accept:"application/vnd.github+json","User-Agent":"LeandroTenorioPortfolio"},
    next:{revalidate:7200},signal:AbortSignal.timeout(6500)
  })
  if(!response.ok)throw new Error(String(response.status))
  return response.json()
}

type Commit={sha:string;commit:{committer:{date:string};message:string}}
type Repo={name:string;language:string|null}
export async function GET(){
  const repos:Repo[]=await github("users/TenorioDevfullStack/repos?type=owner&per_page=100&sort=pushed").catch(()=>[])
  const items=await Promise.all(snapshot.map(async saved=>{
    const language=repos.find(r=>r.name===saved.name)?.language??null
    try{
      const data:Commit[]=await github("repos/TenorioDevfullStack/"+saved.name+"/commits?per_page=30")
      const commits=data.map(({sha,commit},i)=>({
        sha,date:commit.committer.date,title:i<3?commit.message.split("\n")[0].slice(0,115):""
      }))
      return {name:saved.name,language,commits,backup:false}
    }catch(error){
      if(error instanceof Error && ["404","410","451"].includes(error.message))return null
      return {...saved,language,backup:true}
    }
  }))
  return Response.json({items:items.filter(Boolean),at:new Date().toISOString()})
}