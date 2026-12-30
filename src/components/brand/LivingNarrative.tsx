"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { mountEditorialMotion } from "@/lib/editorial-motion";
import { Arrow, Monogram, Wordmark } from "./Marks";

export default function LivingNarrative() {
  const ref = useRef<HTMLElement>(null);
  const t = useTranslations("Studio");
  useEffect(() => ref.current ? mountEditorialMotion(ref.current) : undefined, []);

  return (
    <section ref={ref} className="signature" aria-labelledby="hero-title">
      <picture className="landscape">
        <source media="(max-aspect-ratio: 4/5)" srcSet="/himalaya-mobile.webp"/>
        <Image src="/himalaya.webp" width={1860} height={846} alt="" loading="eager" fetchPriority="high"/>
      </picture>
      <div className="imprint">
        <div className="crest"><Monogram/></div>
        <h1 id="hero-title"><span className="sr-only">NARD</span><Wordmark/></h1>
        <p>{t("heroDescription")}</p>
        <div className="pair">
          <a href="#collection" className="button solid">{t("explore")}<Arrow /></a>
          <a href="#guide" className="button outline">{t("findSignature")}
            <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M2 20c7-2 15-9 18-17C12 4 6 9 6 16M10 15l-1-4m2 5 6-1M6 21c6-4 11 2 16-1"/>
            </svg>
          </a>
        </div>
      </div>
      <a className="down" aria-label={t("scroll")} href="#collection"><Arrow rotate={90}/></a>
    </section>
  );
}
