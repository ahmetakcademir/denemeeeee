import Image from "next/image";
import type { Locale, Product } from "@/data/catalog";
import { editions } from "@/data/editions";
import { Arrow } from "../brand/Marks";
import { Filter, Pairing } from "./Interactive";
import styles from "./Showroom.module.css";

type ShelfProps = {locale:Locale;items:Product[]};
export const sections=["products","categories","collections","sets"] as const;
export type Section=(typeof sections)[number];

function Photograph({src,alt="",wide=false,priority=false}:{src:string;alt?:string;wide?:boolean;priority?:boolean}){
  return <picture>
    <source srcSet={src+"-480.webp 480w, "+src+"-768.webp 768w, "+src+".webp "+(src.startsWith("/atelier/")?1100:1024)+"w"}
      sizes={"(max-width:640px) 94vw, "+(wide?"(max-width:1200px) 50vw, 660px":"(max-width:980px) 46vw, 435px")}/>
    <Image src={src+".webp"} width={1100} height={1100} alt={alt}
      loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"}/>
  </picture>;
}

function Shelf({locale,items,lead=false}:ShelfProps&{lead?:boolean}){
  const t=editions[locale];
  return <div className={styles.shelf}>
    {items.map((p,i)=><a key={p.id} href={"/"+locale+"/"+p.id+"/"} className={styles.tile}
      data-kind={p.kind} data-new={p.isNew} aria-label={p.name+" · "+t.detail}>
      <div className={styles.frame}>
        <Photograph src={p.photos[0]} priority={lead&&i===0}/>
        <div className={styles.label}>{t[p.kind]}</div>
      </div>
      <div className={styles.caption}>
        {p.concept && <small>{t.concept}</small>}
        <h2>{p.name}</h2><p>{p.subtitle}</p>
        <span className={styles.go}><Arrow rotate={-40}/></span>
      </div>
    </a>)}
  </div>;
}

export function NewSeason({locale}:{locale:Locale}) {
  const t=editions[locale];
  return <section id="season" className={styles.season} aria-labelledby="new-collection">
    <div className={"shell "+styles.feature}>
      <div className={styles.pairImages}>
        <a href={"/"+locale+"/kum/"} aria-label="Kum"><Photograph src="/atelier/kum-model" wide/></a>
        <a href={"/"+locale+"/sedir/"} aria-label="Sedir"><Photograph src="/atelier/sedir-stone"/></a>
      </div>
      <div className={styles.copy}>
        <small>{t.new} · {t.concept}</small>
        <h2 id="new-collection">{t.newTitle}</h2>
        <p>{t.newText}</p>
        <a className="button outline" href={"/"+locale+"/products/#new"}>{t.detail}<Arrow/></a>
        <a className={styles.link} href={"/"+locale+"/products/"}>{t.more}<Arrow rotate={-35}/></a>
        <p className={styles.disclosure}>{t.model}</p>
      </div>
    </div>
  </section>;
}

export function Related({locale,items}:ShelfProps) {
  const t=editions[locale];
  return <section className={"shell "+styles.related}>
    <div className={styles.line}><h2>{t.related}</h2><a className={styles.link} href={"/"+locale+"/products/"}>{t.more}<Arrow/></a></div>
    <Shelf items={items} locale={locale}/>
  </section>;
}

export function Showroom({section,locale,items}:ShelfProps & {section:Section}) {
  const t=editions[locale], base="/"+locale+"/";
  const byId=(id:string)=>items.find(p=>p.id===id)!;
  const categories=[["scent","/atelier/spikenard-dawn"],["wear","/atelier/polo-model"],["set","/atelier/sovereign"]] as const;
  const stories = section==="sets" ? [
    {name:byId("sovereign").name,copy:byId("sovereign").subtitle,image:"/atelier/sovereign",ids:["spikenard","polo"],href:base+"sovereign/",cta:t.detail},
    {name:t.pairTitle,copy:t.newText,image:"/atelier/yamac",ids:["sedir","kum"],href:"#pair",cta:t.edit}
  ] : [
    {name:t.lake,copy:t.lakeText,image:"/atelier/spikenard-dawn",ids:["spikenard","polo"],href:base+"sovereign/",cta:byId("sovereign").name},
    {name:t.coast,copy:t.coastText,image:"/atelier/kum-model",ids:["kum","sedir"],href:base+"sets/#pair",cta:t.customize}
  ];
  return <div className={"shell "+styles.page}>
    <div className={styles.intro}>
      <div><a href={base} className={styles.link}><Arrow rotate={180}/>{t.home}</a>
        <h1>{t[section]}</h1>
      </div>
      <p>{t[(section+"Intro") as `${Section}Intro`]}</p>
    </div>
    {section==="products" && <Filter locale={locale}><Shelf items={items} locale={locale} lead/></Filter>}
    {section==="categories"&&<div className={styles.categories}>
      {categories.map(([kind,src],i)=><a key={kind} href={kind==="set"?base+"sets/":base+"products/#"+kind}>
        <Photograph src={src} priority={!i}/>
        <div><small>0{i+1}</small><h2>{t[kind]}</h2><Arrow rotate={-45}/></div>
      </a>)}
    </div>}
    {(section==="sets"||section==="collections")&&stories.map((story,i)=><section key={story.name} className={styles.story}>
      <a href={story.href} aria-label={story.name} className={styles.scene}>
        <Photograph src={story.image} wide priority={!i}/>
      </a>
      <div className={styles.copy}>
        <small>0{i+1} &nbsp; / &nbsp; {i===1?t.concept:t[section]}</small>
        <h2>{story.name}</h2><p>{story.copy}</p>
        <div className={styles.links}>{story.ids.map(id=><a key={id} href={base+id+"/"} className={styles.link}>
          <Image src={byId(id).photos[0]+"-144.webp"} alt="" width={45} height={45}/>{byId(id).name}<Arrow rotate={-45}/></a>)}</div>
        <a className="button outline" href={story.href}>{story.cta}<Arrow/></a>
      </div>
    </section>)}
    {section==="sets"&&<Pairing locale={locale} options={items.filter(p=>p.kind!=="set").map(({id,name,kind,photos,concept})=>({id,name,kind,concept,image:photos[0]}))}/>}
    {(section==="categories"||section==="collections")&&<p className={styles.disclosure}>{t.model}</p>}
    {section!=="products"&&<div className={styles.browse}><a href={base+"products/"} className={styles.link}>{t.more}<Arrow/></a></div>}
  </div>;
}
