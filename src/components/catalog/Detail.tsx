"use client";

import Image from "next/image";
import { useRef, useState, type TouchEvent } from "react";
import type { Locale, Product } from "@/data/catalog";
import { Arrow } from "../brand/Marks";
import styles from "./Detail.module.css";

const text = {
  tr: {
    products: "Ürünler", path: "Sayfa yolu", scent: "Parfüm", wear: "Giyim", set: "Set",
    concept: "Tasarım önizlemesi", gallery: "Fotoğraflar", photo: "Fotoğraf",
    model: "Erkek model üzerinde", weave: "Kumaşın dokusu", closeUp: "Şişe detayı",
    previous: "Önceki fotoğraf", next: "Sonraki fotoğraf", expand: "Fotoğrafı büyüt", close: "Kapat",
    gift: "Hediye notu ekle", edit: "Hediye notunu düzenle", note: "Hediye notu",
    hint: "Notun, bilgi talebine eklenir.", ask: "Bilgi al", askNote: "Notumla bilgi al",
    request: "Bu tasarım ve aşağıdaki notla hediye etme seçenekleri hakkında bilgi alabilir miyim?",
  },
  en: {
    products: "Products", path: "Breadcrumb", scent: "Fragrance", wear: "Clothing", set: "Set",
    concept: "Design preview", gallery: "Gallery", photo: "Photo",
    model: "On a male model", weave: "Fabric texture", closeUp: "Bottle detail",
    previous: "Previous photo", next: "Next photo", expand: "Enlarge photo", close: "Close",
    gift: "Add a gift note", edit: "Edit gift note", note: "Gift note",
    hint: "Your note will be included in your enquiry.", ask: "Enquire", askNote: "Enquire with note",
    request: "Could you tell me more about this design and the option to include the gift note below?",
  },
  de: {
    products: "Produkte", path: "Seitenpfad", scent: "Duft", wear: "Kleidung", set: "Set",
    concept: "Designvorschau", gallery: "Galerie", photo: "Foto",
    model: "Am männlichen Model", weave: "Stoffstruktur", closeUp: "Flakondetail",
    previous: "Vorheriges Foto", next: "Nächstes Foto", expand: "Foto vergrößern", close: "Schließen",
    gift: "Grußtext hinzufügen", edit: "Grußtext bearbeiten", note: "Grußtext",
    hint: "Dein Text wird deiner Anfrage beigefügt.", ask: "Anfragen", askNote: "Mit Grußtext anfragen",
    request: "Könnten Sie mir mehr über dieses Design sagen? Kann ich den folgenden Grußtext beilegen?",
  },
  fr: {
    products: "Produits", path: "Fil d’Ariane", scent: "Parfum", wear: "Vêtement", set: "Coffret",
    concept: "Aperçu de la création", gallery: "Galerie", photo: "Photo",
    model: "Porté par un mannequin homme", weave: "Texture du tissu", closeUp: "Détail du flacon",
    previous: "Photo précédente", next: "Photo suivante", expand: "Agrandir la photo", close: "Fermer",
    gift: "Joindre un mot", edit: "Modifier le mot", note: "Message cadeau",
    hint: "Votre mot sera joint à votre demande.", ask: "Se renseigner", askNote: "Demande avec mon mot",
    request: "Pourriez-vous me renseigner sur cette création et la possibilité de joindre ce mot au cadeau ?",
  },
};

type Props = { product: Product; locale: Locale };
const pad = (value: number) => String(value).padStart(2, "0");

function Gallery({ product, locale }: Props) {
  const t = text[locale];
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const { photos, name } = product;
  const count = photos.length;
  const src = photos[index];
  const position = pad(index + 1) + " / " + pad(count);
  function label(photo: string, i: number) {
    if (photo.endsWith("-model")) return t.model;
    if (photo.endsWith("-weave")) return t.weave;
    if (photo.endsWith("-close")) return t.closeUp;
    return t.photo + " " + (i + 1);
  }
  const alt = name + " · " + label(src, index);

  function step(direction: number) {
    setIndex(current => (current + direction + count) % count);
  }

  function beginSwipe(event: TouchEvent) {
    const touch = event.touches[0];
    start.current = event.touches.length === 1 ? {x: touch.clientX, y: touch.clientY} : null;
  }

  function endSwipe(event: TouchEvent) {
    if (!start.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.current.x;
    const dy = touch.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) {
      step(dx < 0 ? 1 : -1);
    }
  }

  const arrows = count > 1 && <>
    <button type="button" aria-label={t.previous} onClick={() => step(-1)}><Arrow rotate={180}/></button>
    <button type="button" aria-label={t.next} onClick={() => step(1)}><Arrow/></button>
  </>;

  return <section className={styles.gallery} aria-label={t.gallery}
    onKeyDown={event => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }}>
    <div className={styles.frame}>
      <button type="button" className={styles.image} aria-haspopup="dialog"
        aria-label={t.expand + " · " + alt} onTouchStart={beginSwipe} onTouchEnd={endSwipe}
        onClick={() => {setExpanded(true); modal.current?.showModal();}}>
        <picture key={src}>
          <source sizes="(max-width: 800px) 92vw, (max-width: 1440px) 44vw, 640px"
            srcSet={src + "-480.webp 480w, " + src + "-768.webp 768w, " + src + ".webp " + (src.startsWith("/atelier/") ? 1100 : 1024) + "w"}/>
          <Image src={src + ".webp"} alt={alt} fill loading="eager" fetchPriority="high"/>
        </picture>
        <span className={styles.expand}>
          <svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>
          </svg>
        </span>
      </button>
      <span className={styles.count} aria-live="polite" aria-atomic="true">
        <span className="sr-only">{alt} </span>{position}
      </span>
    </div>
    {count > 1 && <div className={styles.controls}>
      <div className={styles.thumbs}>
        {photos.map((photo, i) =>
          <button type="button" key={photo} aria-label={label(photo, i)}
            aria-pressed={index === i} onClick={() => setIndex(i)}>
            <Image src={photo + "-144.webp"} alt="" width={64} height={64} fetchPriority="low"/>
          </button>
        )}
      </div>
      <div className={styles.arrows}>{arrows}</div>
    </div>}
    <dialog ref={modal} className={styles.lightbox} aria-label={name}
      onClose={() => setExpanded(false)} onClick={e => { if (e.target === e.currentTarget) modal.current?.close(); }}>
      <button className={styles.close} type="button" aria-label={t.close} onClick={() => modal.current?.close()}>
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4l14 14M4 18 18 4"/>
        </svg>
      </button>
      <div className={styles.fullImage} onTouchStart={beginSwipe} onTouchEnd={endSwipe}>
        {expanded && <Image key={src} src={src + ".webp"} alt={alt} fill loading="eager"/>}
      </div>
      <div className={styles.caption}>
        <span aria-live="polite" aria-atomic="true">{position}</span>
        {count > 1 && <div className={styles.arrows}>{arrows}</div>}
      </div>
    </dialog>
  </section>;
}

function Enquiry({ product, locale }: Props) {
  const t = text[locale];
  const [note, setNote] = useState("");
  const limit = 140;
  const message = note.trim().replace(/\p{Cs}/gu, "");
  const subject = ["NARD", product.name, message && t.note].filter(Boolean).join(" | ");
  const body = message ? "&body=" + encodeURIComponent(t.request + "\r\n\r\n" + message) : "";

  return <>
    <details className={styles.gift}>
      <summary>
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.3" fill="none">
          <path d="M15 6H3v15h15V10M9 12 19 2l3 3-10 10-4 1zM17 4l3 3"/>
        </svg>
        {message ? t.edit : t.gift}
      </summary>
      <label>
        <span>{t.note}</span><span>{note.length} / {limit}</span>
        <textarea value={note} maxLength={limit} rows={3} aria-describedby="note-hint"
          onChange={event => setNote(event.currentTarget.value)}/>
      </label>
      <p id="note-hint">{t.hint}</p>
    </details>
    <a className={"button solid " + styles.enquire} href={"mailto:hello@akcastudio.com?subject=" + encodeURIComponent(subject) + body}>
      {message ? t.askNote : t.ask}<Arrow rotate={-40}/>
    </a>
  </>;
}

export default function Detail({ product, locale }: Props) {
  const t = text[locale];
  return <article className={"shell " + styles.detail} data-kind={product.kind} aria-labelledby="product-name">
    <nav className={styles.crumb} aria-label={t.path}>
      <a href={"/" + locale + "/"}>NARD</a>
      <a href={"/" + locale + "/products/"}>{t.products}</a>
      <span aria-current="page">{product.name}</span>
    </nav>
    <div className={styles.spread}>
      <Gallery key={product.id} product={product} locale={locale}/>
      <div className={styles.copy}>
        <p className={styles.category}>
          {t[product.kind]}{product.concept && <span>{t.concept}</span>}
        </p>
        <h1 id="product-name">{product.name}</h1>
        <p className={styles.subtitle}>{product.subtitle}</p>
        <p className={styles.description}>{product.description}</p>
        <dl className={styles.specs}>
          {product.specs.map(([label, value]) =>
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          )}
        </dl>
        <Enquiry key={product.id} product={product} locale={locale}/>
      </div>
    </div>
  </article>;
}
