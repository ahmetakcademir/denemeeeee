import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {catalog,type Locale} from "@/data/catalog";
import { season, looks } from "@/data/season";
import { editions } from "@/data/editions";
import InteractiveHeader from "@/components/layout/InteractiveHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Detail from "@/components/catalog/Detail";
import { Related, Showroom, sections, type Section } from "@/components/catalog/Showroom";

type Props = {params:Promise<{locale:Locale;page:string}>};
export const dynamicParams=false;
export function generateStaticParams(){
  return [...sections,...catalog("tr").map(p=>p.id)].map(page=>({page}));
}

export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {locale,page}=await params;
  const t=editions[locale];
  const product=catalog(locale).find(item=>item.id===page);
  if(!product&&!sections.includes(page as Section))notFound();
  const title=(product?.name ?? t[page as Section])+" — NARD";
  const description=product?.subtitle ?? t[(page+"Intro") as `${Section}Intro`];
  const path=(l:string)=>"/"+l+"/"+page+"/";
  const url=path(locale);
  const share=product?.photos[0] ?? (page==="sets"?"/atelier/sovereign":"/atelier/spikenard-dawn");
  return {title,description,alternates:{canonical:url,languages:{tr:path("tr"),en:path("en"),de:path("de"),fr:path("fr"),"x-default":path("tr")}},
    openGraph:{title,description,siteName:"NARD",url,images:[{url:share+".webp",alt:title}]}};
}

export default async function CatalogPage({params}:Props){
  const {locale,page}=await params;
  setRequestLocale(locale);
  const s=await getTranslations("Studio");
  const items=catalog(locale);
  const product=items.find(item=>item.id===page);
  if(!product&&!sections.includes(page as Section)) notFound();
  const partners=looks.find(ids=>ids.includes(page))??[];
  const affinity=(p:typeof items[number])=>partners.includes(p.id)?3:p.category===product?.category?2:p.kind===product?.kind?1:0;
  const related=items.filter(p=>p.id!==page).sort((a,b)=>affinity(b)-affinity(a)).slice(0,3);
  const guide=season[locale];
  return <>
    <a href="#main" className="skip-link">{s("skip")}</a>
    <InteractiveHeader page={page}/>
    <main id="main">
      {product ? <>
        <Detail product={product} locale={locale}/>
        {(product.kind==="wear"||product.concept)&&<p className="shell model-credit">{product.kind==="wear"?guide.fibre:product.kind==="scent"?guide.scentBrief:guide.packageBrief}</p>}
        <Related locale={locale} items={related}/>
      </> : <Showroom section={page as Section} items={items} locale={locale}/>}
    </main>
    <SiteFooter locale={locale}/>
  </>;
}
