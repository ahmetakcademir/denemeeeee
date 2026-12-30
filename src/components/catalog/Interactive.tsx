"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import type { Product, Locale } from "@/data/catalog";
import { editions } from "@/data/editions";
import { Arrow } from "../brand/Marks";
import styles from "./Showroom.module.css";

const filters = ["all", "new", "scent", "wear", "set"] as const;
function listen(update: () => void) {
  window.addEventListener("hashchange",update);
  return () => window.removeEventListener("hashchange",update);
}

export function Filter({ locale, children }: {locale:Locale; children:ReactNode}) {
  const t=editions[locale];
  const hash=useSyncExternalStore(listen,()=>location.hash.slice(1),()=>"all");
  const selected=filters.find(id=>id===hash) ?? "all";
  return <div className={styles.filtered} data-filter={selected}>
    <nav className={styles.filters} aria-label={t.categories}>
      {filters.map(id=><a key={id} id={id} href={"#"+id} aria-current={selected===id?"true":undefined}>{t[id]}</a>)}
    </nav>
    {children}
  </div>;
}

type Option = Pick<Product,"id" | "name" | "kind" | "concept"> & {image:string};
export function Pairing({options,locale}:{options:Option[];locale:Locale}){
  const t=editions[locale];
  const [choice,choose] = useState({scent:"sedir",wear:"kum"});
  const duo=[choice.scent,choice.wear].map(id=>options.find(x=>x.id===id)!);
  const title=duo.map(p=>p.name).join(" + ");
  const href="mailto:hello@akcastudio.com?subject="+encodeURIComponent("NARD | "+title)+"&body="+encodeURIComponent(t.ask+"\r\n"+title);
  return <section className={styles.custom} id="pair" aria-labelledby="compose">
    <div className={styles.duo}>
      {duo.map(x=><a key={x.id} href={"/"+locale+"/"+x.id+"/"}>
        <Image src={x.image+"-480.webp"} width={480} height={480} alt=""/>
        <span>{x.name}<Arrow rotate={-45}/></span>
      </a>)}
    </div>
    <div>
      <h2 id="compose">{t.customize}</h2><p>{t.choose}</p>
      {(["scent","wear"] as const).map(kind=><fieldset key={kind}>
        <legend>{kind==="scent"?t.pickScent:t.pickWear}</legend>
        {options.filter(x=>x.kind===kind).map(x=><button key={x.id} type="button"
           onClick={()=>choose(old=>({...old,[kind]:x.id}))}
           aria-pressed={choice[kind]===x.id}>{x.name}</button>)}
      </fieldset>)}
      <p aria-live="polite" className={styles.selection}>{title}{duo.some(x=>x.concept)&&<small>{t.concept}</small>}</p>
      <a href={href} className="button solid">{t.inquire}<Arrow rotate={-45}/></a>
    </div>
  </section>;
}
