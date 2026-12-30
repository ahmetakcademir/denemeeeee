"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import type { Product, Locale } from "@/data/catalog";
import { editions } from "@/data/editions";
import { season } from "@/data/season";
import { Arrow } from "../brand/Marks";
import { candidates } from "./pictures";
import styles from "./Showroom.module.css";

const filters = ["all", "new", "scent", "wear", "polo", "shirt", "trouser", "box", "set"] as const;
const Styled = createContext(false);
function listen(update: () => void) {
  window.addEventListener("hashchange",update);
  return () => window.removeEventListener("hashchange",update);
}

export function Filter({ locale, children }: {locale:Locale; children:ReactNode}) {
  const t={...editions[locale],...season[locale]};
  const hash=useSyncExternalStore(listen,()=>location.hash.slice(1),()=>"all");
  const selected=filters.find(id=>id===hash) ?? "all";
  const [worn,setWorn]=useState(false);
  const hasClothes=!(["scent","box","set"] as string[]).includes(selected);
  return <div className={styles.filtered} data-filter={selected}>
    <nav className={styles.filters} aria-label={t.categories}>
      {filters.map(id=><a key={id} id={id} href={"#"+id} aria-current={selected===id?"true":undefined}>{t[id]}</a>)}
    </nav>
    {hasClothes&&<div className={styles.mode}>
      <button type="button" aria-pressed={!worn} onClick={()=>setWorn(false)}>{t.flat}</button>
      <button type="button" aria-pressed={worn} onClick={()=>setWorn(true)}>{t.onModel}</button>
    </div>}
    <Styled.Provider value={hasClothes&&worn}>{children}</Styled.Provider>
    {hasClothes&&<p className={styles.disclosure}>{t.fibre}</p>}
  </div>;
}

export function ItemLink({href,kind,cut,isNew,label,children}:{href:string;kind:string;cut?:string;isNew:boolean;label:string;children:ReactNode}) {
  const model=useContext(Styled)&&kind==="wear";
  return <a href={href+(model?"#model":"")} className={styles.tile} data-kind={kind}
    data-cut={cut} data-new={isNew} aria-label={label}>{children}</a>;
}

export function CardPhoto({product,model,lead}:{product:string;model?:string;lead:boolean}){
  const show=useContext(Styled)&&model;
  const src=show||product;
  return <picture data-worn={!!show}>
    <source srcSet={candidates(src)} sizes="(max-width:640px) 90vw, (max-width:980px) 44vw, 420px" />
    <Image src={src+".webp"} width={560} height={560} alt="" loading={lead?"eager":"lazy"} fetchPriority={lead?"high":"auto"}/>
  </picture>;
}

type Option = Pick<Product,"id" | "name" | "kind" | "concept" | "category"> & {image:string};
export function Pairing({options,locale}:{options:Option[];locale:Locale}){
  const t={...editions[locale],...season[locale]};
  const [choice,choose] = useState({scent:"sedir",wear:"kum",box:""});
  const duo=Object.values(choice).filter(Boolean).map(id=>options.find(x=>x.id===id)!);
  const title=duo.map(p=>p.name).join(" + ");
  const href="mailto:hello@akcastudio.com?subject="+encodeURIComponent("NARD | "+title)+"&body="+encodeURIComponent(title);
  return <section className={styles.custom} id="pair" aria-labelledby="compose">
    <div className={styles.duo}>
      {duo.map(x=><a key={x.id} href={"/"+locale+"/"+x.id+"/"}>
        <Image src={x.image+"-480.webp"} width={480} height={480} alt=""/>
        <span>{x.name}<Arrow rotate={-45}/></span>
      </a>)}
    </div>
    <div>
      <h2 id="compose">{t.customize}</h2><p>{t.choose}</p>
      {(["scent","wear","box"] as const).map(kind=><label key={kind} className={styles.select}>
        {kind==="scent"?t.pickScent:kind==="box"?t.chooseBox:t.pickWear}
        <select value={choice[kind]} onChange={e=>{const id=e.currentTarget.value;choose(old=>({...old,[kind]:id}))}}>
          {kind==="box"&&<option value="">{t.bare}</option>}
          {options.filter(x=>kind==="box"?x.id==="avlu":x.kind===kind).map(x=>
            <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </label>)}
      <p className={styles.fine}>{t.sizeHint}</p>
      <p aria-live="polite" className={styles.selection}>{title}{duo.some(x=>x.concept)&&<small>{t.concept}</small>}</p>
      <a href={href} className="button solid">{t.inquire}<Arrow rotate={-45}/></a>
    </div>
  </section>;
}
