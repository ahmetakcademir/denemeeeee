import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {catalog,type Locale} from "@/data/catalog";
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
  const related=items.filter(p=>p.id!==page).sort((a,b)=>Number(b.isNew===product?.isNew)-Number(a.isNew===product?.isNew)).slice(0,3);
  return <>
    <a href="#main" className="skip-link">{s("skip")}</a>
    <InteractiveHeader page={page}/>
    <main id="main">
      {product ? <>
        <Detail product={product} locale={locale}/>
        {product.kind==="wear"&&<p className="shell model-credit">{editions[locale].model}</p>}
        <Related locale={locale} items={related}/>
      </> : <Showroom section={page as Section} items={items} locale={locale}/>}
    </main>
    <SiteFooter locale={locale}/>
  </>;
}
