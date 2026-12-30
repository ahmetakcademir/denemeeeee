"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Monogram, Wordmark } from "../brand/Marks";
import CustomSoundToggle from "../ui/CustomSoundToggle";
import styles from "./Header.module.css";

const languages = { tr: "Türkçe", en: "English", de: "Deutsch", fr: "Français" };
const sections = ["collection", "campaign", "season", "guide", "contact"] as const;
const catalogue = {
  tr: { products: "Ürünler", categories: "Kategoriler", collections: "Koleksiyonlar", sets: "Setler" },
  en: { products: "Products", categories: "Categories", collections: "Collections", sets: "Sets" },
  de: { products: "Produkte", categories: "Kategorien", collections: "Kollektionen", sets: "Sets" },
  fr: { products: "Produits", categories: "Catégories", collections: "Collections", sets: "Coffrets" },
};
type Panel = "languages" | "navigation";

function Globe() {
  return <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.25">
    <circle cx="12" cy="12" r="9.5" />
    <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
    <path d="M2.5 12h19M4.6 6.1Q12 9.8 19.4 6.1M4.6 17.9Q12 14.2 19.4 17.9" />
  </svg>;
}

export default function InteractiveHeader({ page = "" }: { page?: string }) {
  const locale = useLocale();
  const t = useTranslations("Studio");
  const n = useTranslations("Navbar");
  const home = "/" + locale + "/";
  const path = page ? page + "/" : "";
  const labels = catalogue[locale as keyof typeof catalogue];
  const [open, setOpen] = useState<Panel | null>(null);
  const [hash, setHash] = useState("");
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const language = useRef<HTMLDivElement>(null);
  const mobile = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const anchors = page ? [] : sections.map(id => document.getElementById(id));
    let frame = 0;
    function sync() {
      frame = 0;
      setScrolled(window.scrollY > 8);
      if (page) return;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
      let current = "";
      for (const section of anchors) {
        if (section && section.getBoundingClientRect().top <= window.innerHeight * .38) current = section.id;
      }
      const guideVisible = window.location.hash === "#guide" &&
        (anchors[sections.indexOf("guide")]?.getBoundingClientRect().top ?? -1) >= (document.querySelector("header")?.offsetHeight ?? 0) - 1;
      setActive(atEnd ? (guideVisible ? "guide" : "contact") : current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    function resize() {
      schedule();
      if (mobile.current?.offsetWidth === 0) setOpen(old => old === "navigation" ? null : old);
    }
    schedule();
    window.addEventListener("scroll", schedule, {passive:true});
    window.addEventListener("hashchange", schedule);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("resize", resize);
    };
  }, [page]);

  useEffect(() => {
    if (!open) return;
    const panel = open === "navigation" ? mobile.current : language.current;
    const dismiss = (event: Event) => {
      if (!panel?.contains(event.target as Node)) setOpen(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      panel?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function languageTarget() {
    const fragment = window.location.hash;
    if (page) return fragment;
    const top = document.querySelector("header")?.offsetHeight ?? 0;
    const heading = document.getElementById("scent-story")?.getBoundingClientRect();
    const cards = Array.from(document.querySelectorAll<HTMLElement>("#collection article[id]"));
    const atReadingLine = (el: HTMLElement) => {
      const {bottom, top: start} = el.getBoundingClientRect();
      const point = top + (window.innerHeight - top) * .35;
      return start <= point && bottom > point;
    };
    const current = cards.find(el => "#" + el.id === fragment && atReadingLine(el));
    const product = current ?? cards.find(atReadingLine);
    if (product && (current || !heading || heading.bottom <= top)) return "#" + product.id;
    return active ? "#" + active : "";
  }

  function toggle(panel: Panel) {
    if (panel === "languages" && panel !== open) setHash(languageTarget());
    setOpen(open === panel ? null : panel);
  }

  const current = page
    ? page === "sovereign" ? "sets" : page in labels ? page : "products"
    : active === "collection" ? "collections" : (active === "season"||active === "campaign") ? "products" : active;
  const links = Object.entries({...labels, guide:t("findSignature"), contact:t("contact")}).map(([id, label]) => {
    const section = id === "guide" || id === "contact";
    return <a key={id} href={home + (section ? "#" + id : id + "/")}
      aria-current={id === current ? (id === page ? "page" : "location") : undefined}
      onClick={() => setOpen(null)}>{label}</a>;
  });

  return <header className={styles.bar} data-scrolled={scrolled}>
    <div className={styles.inner}>
      <a className={styles.brand} href={page ? home : "#main"} aria-label="NARD" onClick={() => setOpen(null)}>
        <Monogram /><Wordmark />
      </a>
      <nav className={styles.primary} aria-label={t("navigation")}>{links}</nav>
      <div className={styles.utilities}>
        <CustomSoundToggle />
        <div className={styles.language} ref={language}>
          <button type="button" className={styles.trigger} aria-expanded={open === "languages"}
            aria-controls="languages" aria-label={n("region") + " · " + locale.toUpperCase()}
            onClick={() => toggle("languages")}>
            <Globe />
            {locale.toUpperCase()}
            <svg aria-hidden="true" width="11" height="7" viewBox="0 0 11 7" fill="none">
              <path d="M1 1l4.5 4.5L10 1" stroke="currentColor" strokeWidth="1.3"/>
            </svg>
          </button>
          <nav id="languages" className={styles.sheet} hidden={open !== "languages"} aria-label={n("region")}>
            {Object.entries(languages).map(([code, name]) => (
              <a key={code} href={"/" + code + "/" + path + hash} lang={code} hrefLang={code}
                aria-current={locale === code ? "page" : undefined} onClick={() => setOpen(null)}>
                <span aria-hidden="true">{code.toUpperCase()}</span>
                {name}
                {code === locale && <svg width="17" height="15" viewBox="0 0 17 15" aria-hidden="true">
                  <path d="M1.5 7.5L6.1 12 15.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.35"/>
                </svg>}
              </a>
            ))}
          </nav>
        </div>
        <div className={styles.mobile} ref={mobile}>
          <button type="button" className={styles.menuToggle}
            aria-label={t("navigation")} aria-expanded={open === "navigation"}
            aria-controls="mobile-navigation" onClick={() => toggle("navigation")}>
            <svg aria-hidden="true" width="26" height="24" viewBox="0 0 26 24" fill="none" strokeWidth="1.4" stroke="currentColor">
              <path d="M1 8h24"/><path d="M1 16h24"/>
            </svg>
          </button>
          <nav className={styles.menu} aria-label={t("navigation")} id="mobile-navigation" hidden={open !== "navigation"}>
            {links}
          </nav>
        </div>
      </div>
    </div>
  </header>;
}
