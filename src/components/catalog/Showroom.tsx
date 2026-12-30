import Image from "next/image";
import type { Locale, Product } from "@/data/catalog";
import { editions } from "@/data/editions";
import { Arrow } from "../brand/Marks";
import { Filter, Pairing, CardPhoto, ItemLink } from "./Interactive";
import { looks, season } from "@/data/season";
import { candidates } from "./pictures";
import styles from "./Showroom.module.css";

type ShelfProps = {locale:Locale;items:Product[]};
export const sections=["products","categories","collections","sets"] as const;
export type Section=(typeof sections)[number];

function Photograph({src,alt="",wide=false,priority=false}:{src:string;alt?:string;wide?:boolean;priority?:boolean}){
  return <picture>
    <source srcSet={candidates(src)}
      sizes={"(max-width:640px) 94vw, "+(wide?"(max-width:1200px) 50vw, 660px":"(max-width:980px) 46vw, 435px")}/>
    <Image src={src+".webp"} width={1100} height={1100} alt={alt}
      loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"}/>
  </picture>;
}

function Shelf({locale,items,lead=false}:ShelfProps&{lead?:boolean}){
  const t={...editions[locale],...season[locale]};
  return <div className={styles.shelf}>
    {items.map((p,i)=><ItemLink key={p.id} href={"/"+locale+"/"+p.id+"/"}
      kind={p.category==="box"?"box":p.kind} cut={p.category} isNew={p.isNew} label={p.name+" · "+t.detail}>
      <div className={styles.frame}>
        <CardPhoto product={p.photos[0]} model={p.kind==="wear"?p.photos[1]:undefined} lead={lead&&i===0}/>
        <div className={styles.label}>{t[p.category==="perfume"?"scent":p.category??p.kind]}</div>
      </div>
      <div className={styles.caption}>
        {p.concept && <small>{t.concept}</small>}
        <h2>{p.name}</h2><p>{p.subtitle}</p>
        <span className={styles.go}><Arrow rotate={-40}/></span>
      </div>
    </ItemLink>)}
  </div>;
}

export function NewSeason({locale}:{locale:Locale}) {
  const t=editions[locale];
  return <section id="season" className={styles.season} aria-labelledby="new-collection">
    <div className={"shell "+styles.feature}>
      <div className={styles.pairImages}>
        <a href={"/"+locale+"/kum/"} aria-label="Kum"><Photograph src="/atelier/kum-cast-model" wide/></a>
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

export function Campaign({locale}:{locale:Locale}) {
  const t=season[locale];
  const portraits=[
    ["orman","Mert","Orman","mert"],["kiyi","Ege","Kıyı","kiyi-side"],
    ["gece","Atlas","Gece","gece-model"],["kiremit","Doruk","Kiremit","kiremit-move"]
  ];
  return <section className={"shell "+styles.campaign} id="campaign">
    <div className={styles.line}><h2>{t.people}</h2><a className={styles.link} href={"/"+locale+"/collections/"}>{t.see}<Arrow/></a></div>
    <div className={styles.lineup}>{portraits.map(([id,model,name,image])=>
      <a key={id} href={"/"+locale+"/"+id+"/#model"}>
        <Photograph src={"/atelier/"+image}/>
        <span>{name} <small>{model}</small><Arrow rotate={-45}/></span>
      </a>)}</div>
    <p className={styles.disclosure}>{t.fibre}</p>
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
  const t={...editions[locale],...season[locale]}, base="/"+locale+"/";
  const byId=(id:string)=>items.find(p=>p.id===id)!;
  const categories=[["scent","/atelier/incir"],["polo","/atelier/mert"],["shirt","/atelier/kum-cast-model"],["trouser","/atelier/tas"],["box","/atelier/kemer"],["set","/atelier/sovereign"]] as const;
  const stories = section==="sets" ? [
    {name:byId("sovereign").name,copy:byId("sovereign").subtitle,image:"/atelier/sovereign",ids:["spikenard","polo"],href:base+"sovereign/",cta:t.detail},
    {name:t.pairTitle,copy:t.newText,image:"/atelier/yamac",ids:["sedir","kum"],href:"#pair",cta:t.edit}
  ] : [
    ...looks.map((ids,i)=>({name:t.trend[i],copy:t.lines[i],image:byId(ids[0]).photos[1],ids,href:base+ids[0]+"/",cta:byId(ids[0]).name})),
    {name:t.lake,copy:t.lakeText,image:"/atelier/spikenard-dawn",ids:["spikenard","polo"],href:base+"sovereign/",cta:byId("sovereign").name},
    {name:t.coast,copy:t.coastText,image:"/atelier/kum-cast-model",ids:["kum","sedir"],href:base+"sets/#pair",cta:t.customize}
  ];
  return <div className={"shell "+styles.page}>
    <div className={styles.intro}>
      <div><a href={base} className={styles.link}><Arrow rotate={180}/>{t.home}</a>
        <h1>{t[section]}</h1>
      </div>
      <p>{section==="collections"?t.intro:t[(section+"Intro") as `${Section}Intro`]}</p>
    </div>
    {section==="sets"&&<div className={styles.quick}><a className={styles.link} href="#pair">{t.customize}<Arrow rotate={90}/></a><a className={styles.link} href="#boxes">{t.boxList}<Arrow rotate={90}/></a></div>}
    {section==="products" && <Filter locale={locale}><Shelf items={items} locale={locale} lead/></Filter>}
    {section==="categories"&&<div className={styles.categories}>
      {categories.map(([kind,src],i)=><a key={kind} data-theme={kind} href={kind==="set"?base+"sets/":base+"products/#"+kind}>
        <Photograph src={src} priority={!i}/>
        <div><small>0{i+1}</small><h2>{t[kind]}</h2><Arrow rotate={-45}/></div>
      </a>)}
    </div>}
    {(section==="sets"||section==="collections")&&stories.map((story,i)=><section key={story.name} className={styles.story}>
      <a href={story.href} aria-label={story.name} className={styles.scene} data-theme={section==="sets"?"set":"wear"}>
        <Photograph src={story.image} wide priority={!i}/>
      </a>
      <div className={styles.copy}>
        <small>0{i+1} &nbsp; / &nbsp; {story.ids.some(id=>byId(id).concept)?t.concept:t[section]}</small>
        <h2>{story.name}</h2><p>{story.copy}</p>
        <div className={styles.links}>{story.ids.map(id=><a key={id} href={base+id+"/"} className={styles.link}>
          <Image src={byId(id).photos[0]+"-144.webp"} alt="" width={45} height={45}/>{byId(id).name}<Arrow rotate={-45}/></a>)}</div>
        <a className="button outline" href={story.href}>{story.cta}<Arrow/></a>
      </div>
    </section>)}
    {section==="sets"&&<><Pairing locale={locale} options={items.filter(p=>p.kind!=="set"||p.id==="avlu").map(({id,name,kind,photos,concept})=>({id,name,kind,concept,image:photos[0]}))}/><section className={styles.related} id="boxes"><div className={styles.line}><h2>{t.solo}</h2></div><Shelf locale={locale} items={items.filter(p=>p.category==="box")}/></section></>}
    {(section==="categories"||section==="collections")&&<p className={styles.disclosure}>{t.fibre}</p>}
    {section!=="products"&&<div className={styles.browse}><a href={base+"products/"} className={styles.link}>{t.more}<Arrow/></a></div>}
  </div>;
}
