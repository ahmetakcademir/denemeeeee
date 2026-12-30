"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import InteractiveHeader from "@/components/layout/InteractiveHeader";
import ScentGuide from "@/components/brand/ScentGuide";
import LivingNarrative from "@/components/brand/LivingNarrative";
import ProductPhoto from "@/components/brand/ProductPhoto";
import ParallaxCard3D from "@/components/ui/3DParallaxCard";
import ProductCard from "@/components/brand/ProductCard";
import { Arrow, Monogram, Wordmark } from "@/components/brand/Marks";
import catalog from "@/data/products.json";
import type { DBProductDataset, Region } from "@/store/useStore";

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

export default function Home() {
  const locale = useLocale() as Region;
  const p = useTranslations("Products");
  const s = useTranslations("Studio");
  const a = useTranslations("Atelier");
  const q = useTranslations("Quiz");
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
            entries={products[item.kind].specs?.[locale] || []} enquiry={enquiry(item.title)}/>)}
        </div>
        <article id="sovereign" className="sovereign" aria-labelledby="set-title">
          <ProductPhoto src="sovereign-pack" name={q("matchPack")} wide/>
          <div className="set-copy">
            <Monogram/>
            <h3 id="set-title">{q("matchPack")}</h3>
            <p>{q("packDesc")}</p>
            <a className="button outline" href={enquiry(q("matchPack"))}>{s("enquireSet")}<Arrow rotate={-45}/></a>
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
    <footer className="site-footer shell">
      <a className="brand" href="#main" aria-label="NARD"><Monogram/><Wordmark/></a>
      <small>© {new Date().getFullYear()} NARD</small>
      <a href="https://akcastudio.com/" target="_blank" rel="noopener noreferrer">AKÇA Studio<Arrow rotate={-45}/></a>
      <a className="back-top" href="#main">{s("backTop")}<Arrow rotate={-90}/></a>
    </footer>
  </>;
}
