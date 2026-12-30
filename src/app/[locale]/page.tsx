import Image from "next/image";
import {getTranslations, setRequestLocale} from "next-intl/server";
import SiteFooter from "@/components/layout/SiteFooter";
import {NewSeason, Campaign} from "@/components/catalog/Showroom";
import InteractiveHeader from "@/components/layout/InteractiveHeader";
import ScentGuide from "@/components/brand/ScentGuide";
import LivingNarrative from "@/components/brand/LivingNarrative";
import ProductPhoto from "@/components/brand/ProductPhoto";
import ParallaxCard3D from "@/components/ui/3DParallaxCard";
import ProductCard from "@/components/brand/ProductCard";
import { Arrow, Monogram } from "@/components/brand/Marks";
import catalog from "@/data/products.json";
import type { Locale } from "@/data/catalog";
import type { DBProductDataset } from "@/store/useStore";

const products = catalog as DBProductDataset;
const contact = "hello@akcastudio.com";
const enquiry = (product: string) => "mailto:" + contact + "?subject=" + encodeURIComponent("NARD | " + product);

function Specifications({ entries, label }: {entries:string[]; label:string}) {
  return <div className="specifications">
    <h4>{label}</h4>
    <dl>{entries.map(entry => {
      const i = entry.indexOf(":");
      return <div key={entry}>
        <dt>{i < 0 ? "—" : entry.slice(0,i).trim()}</dt>
        <dd>{i < 0 ? entry : entry.slice(i+1).trim()}</dd>
      </div>;
    })}</dl>
  </div>;
}

export default async function Home({params}:{params:Promise<{locale:Locale}>}) {
  const {locale}=await params;
  setRequestLocale(locale);
  const p = await getTranslations("Products");
  const s = await getTranslations("Studio");
  const a = await getTranslations("Atelier");
  const q = await getTranslations("Quiz");
  const pair = [
    {kind:"perfume", id:"spikenard", title:p("perfumeTitle"), copy:p("perfumeDesc"),
      category:s("fragrance"), label:s("notes")},
    {kind:"polo", id:"polo", title:p("poloTitle"), copy:p("poloDesc"),
      category:s("texture"), label:p("featuresTitle")}
  ] as const;

  return <>
    <a href="#main" className="skip-link">{s("skip")}</a>
    <InteractiveHeader />
    <main id="main">
      <LivingNarrative />
      <section id="collection" className="collection shell" aria-labelledby="collection-title">
        <header id="scent-story" className="collection-heading">
          <h2 id="collection-title">{a("collection")}</h2>
          <nav aria-label={s("collectionNavigation")}>
            <a href="#spikenard">Spikenard</a>
            <a href="#polo">Polo</a>
            <a href="#sovereign">Sovereign</a>
          </nav>
        </header>
        <div className="diptych">
          {pair.map(item => <ProductCard key={item.id} {...item}
            entries={products[item.kind].specs?.[locale] || []} destination={"/"+locale+"/"+item.id+"/"}/>)}
        </div>
        <article id="sovereign" className="sovereign" aria-labelledby="set-title">
          <ProductPhoto src="atelier/sovereign" name={q("matchPack")} wide/>
          <div className="set-copy">
            <Monogram/>
            <h3 id="set-title"><a href={"/"+locale+"/sovereign/"} className="card-hit">{q("matchPack")}</a></h3>
            <p>{q("packDesc")}</p>
            <a className="button outline" href={"/"+locale+"/sovereign/"}>{s("view")}<Arrow rotate={-45}/></a>
          </div>
        </article>
        {!!products.customProducts?.length && <section className="other" aria-labelledby="other-title">
          <h3 id="other-title">{s("moreCollection")}</h3>
          <div className="diptych">{products.customProducts.map(item => {
            const name = typeof item.name === "string" ? item.name : item.name[locale] || item.name.tr;
            const description = typeof item.description === "string" ? item.description : item.description[locale] || item.description.tr;
            return <article key={item.id}>
              <ParallaxCard3D productType="custom">
                <Image src={item.image} alt={name} width={1024} height={1024}/>
                <h3>{name}</h3><p>{description}</p>
                <Specifications entries={item.specs} label={s("details")}/>
                <a className="button outline" href={enquiry(name)}>{s("enquire")}<Arrow rotate={-45}/></a>
              </ParallaxCard3D>
            </article>;
          })}</div>
        </section>}
      </section>
      <Campaign locale={locale}/>
      <NewSeason locale={locale}/>
      <section id="guide" className="guide-section" aria-labelledby="guide-title">
        <div className="shell guide-layout">
          <div className="guide-intro">
            <Monogram/>
            <h2 id="guide-title">{s("guideTitle")}</h2>
            <p>{s("guideDescription")}</p>
          </div>
          <ScentGuide/>
        </div>
      </section>
      <section id="contact" className="contact shell" aria-labelledby="contact-title">
        <div><h2 id="contact-title">{s("contact")}</h2><p>{s("contactDescription")}</p></div>
        <a href={enquiry(a("collection"))}>{contact}<Arrow rotate={-45}/></a>
      </section>
    </main>
    <SiteFooter locale={locale}/>
  </>;
}
