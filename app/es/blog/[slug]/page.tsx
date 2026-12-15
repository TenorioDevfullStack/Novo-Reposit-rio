import {BlogPage,metadataFor} from "@/components/blog-page"
import {blog} from "@/lib/blog"
type Props={params:Promise<{slug:string}>}
export function generateStaticParams(){return blog("es").posts.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props){return metadataFor("es",[(await params).slug])}
export default async function Page({params}:Props){return <BlogPage lang="es" slug={[(await params).slug]}/>}
