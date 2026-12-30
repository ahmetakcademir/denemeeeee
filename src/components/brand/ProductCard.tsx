"use client";

import { useState } from "react";
import {useTranslations} from "next-intl";
import { Arrow, DetailIcon } from "./Marks";
import ProductPhoto from "./ProductPhoto";
import ParallaxCard3D from "../ui/3DParallaxCard";

interface CardProps {
  kind: "perfume" | "polo";
  id: string;
  category: string;
  title: string;
  copy: string;
  label: string;
  entries: string[];
  destination: string;
}

export default function ProductCard({kind,id,category,title,copy,label,entries,destination}:CardProps) {
  const [open,setOpen] = useState(false);
  const state = useTranslations("Studio");
  return <article id={id} className="plate" aria-labelledby={id+"-title"}>
    <ParallaxCard3D productType={kind}>
      <div className="plate-title">
        <span><DetailIcon type={kind}/>{category}</span>
        <span className="plate-rule"/>
        <span>{kind==="perfume"?"Spikenard":"280 GSM"}</span>
      </div>
      <div className="card-display" data-open={open}>
        <div className="card-face" hidden={open}>
          <ProductPhoto src={kind} name={title}/>
        </div>
        <div className="card-notes" id={id+"-details"} hidden={!open}>
          <h4>{label}</h4>
          <dl>{entries.map(entry => {
            const colon=entry.indexOf(":");
            return <div key={entry}><dt>{entry.slice(0,colon).trim()}</dt><dd>{entry.slice(colon+1).trim()}</dd></div>;
          })}</dl>
        </div>
      </div>
      <h3 id={id+"-title"}><a className="card-hit" href={destination}>{title}</a></h3>
      <p className="plate-copy" hidden={open}>{copy}</p>
      <div className="card-actions">
        <button type="button" className="detail" aria-controls={id+"-details"} aria-expanded={open}
          onClick={()=>setOpen(v=>!v)}>
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.45">
            <path d="M3 10h14M10 3v14"/>
          </svg>
          {open?state("backPhoto"):label}
        </button>
        <a className="button solid" href={destination} aria-label={title+" · "+state("view")}>{state("view")}<Arrow rotate={-40}/></a>
      </div>
    </ParallaxCard3D>
  </article>;
}
