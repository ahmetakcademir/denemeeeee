"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Arrow, Monogram, Wordmark } from "../brand/Marks";
import { installMotionPreference } from "@/lib/editorial-motion";
import type {Locale} from "@/data/catalog";

export default function SiteFooter({locale}:{locale:Locale}){
  const s=useTranslations("Studio");
  useEffect(()=>installMotionPreference(),[]);
  return <footer className="site-footer shell">
    <a className="brand" href={"/"+locale+"/"} aria-label="NARD"><Monogram/><Wordmark/></a>
    <small>© {new Date().getFullYear()} NARD</small>
    <a href="https://akcastudio.com/" target="_blank" rel="noopener noreferrer">AKÇA Studio<Arrow rotate={-45}/></a>
    <a className="back-top" href="#main">{s("backTop")}<Arrow rotate={-90}/></a>
  </footer>;
}
