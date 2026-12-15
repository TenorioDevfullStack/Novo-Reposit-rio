import {BlogPage,metadataFor} from "@/components/blog-page"
import {blog} from "@/lib/blog"
type Props={params:Promise<{slug:string}>}
export function generateStaticParams(){return blog("pt").posts.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props){return metadataFor("pt",[(await params).slug])}
export default async function Page({params}:Props){return <BlogPage lang="pt" slug={[(await params).slug]}/>}
