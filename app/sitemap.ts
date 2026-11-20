import type { MetadataRoute } from "next";
import { media } from "@/lib/media";
import { site } from "@/lib/site";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{return ["","/press","/press/microgrants-2026","/about","/faq","/grant-calendar","/programs","/grants.html","/media","/impact","/partners","/stories","/contact","/donate","/merch",...media.map(v=>`/media/${v.slug}`)].map(path=>({url:`${site.url}${path}`,...(path==="/press"?{lastModified:"2026-11-20"}:{}),changeFrequency:"monthly",priority:path===""?1:path==="/media"||path==="/press"?0.9:0.7}));}
