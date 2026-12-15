import {BlogPage,metadataFor} from "@/components/blog-page"
import {blog} from "@/lib/blog"
type Props={params:Promise<{slug:string}>}
export function generateStaticParams(){return blog("en").posts.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props){return metadataFor("en",[(await params).slug])}
export default async function Page({params}:Props){return <BlogPage lang="en" slug={[(await params).slug]}/>}
