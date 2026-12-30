"use client";

import Image from "next/image";
import { type CSSProperties, useLayoutEffect, useSyncExternalStore, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import type { Locale, Product } from "@/data/catalog";
import { Arrow } from "../brand/Marks";
import styles from "./Detail.module.css";
import { candidates } from "./pictures";

const text = {
  tr: {
    products: "Ürünler", path: "Sayfa yolu", scent: "Parfüm", wear: "Giyim", set: "Set",
    concept: "Tasarım önizlemesi", gallery: "Fotoğraflar", photo: "Fotoğraf",
    polo: "Polo yaka", shirt: "Gömlek", trouser: "Pantolon", box: "Kutu", perfume: "Parfüm",
    zoom: "Yakınlaştır", fit: "Ekrana sığdır", product: "Ürün çekimi", pose: "Poz",
    model: "Model", weave: "Kumaşın dokusu", closeUp: "Şişe detayı",
    previous: "Önceki fotoğraf", next: "Sonraki fotoğraf", expand: "Fotoğrafı büyüt", close: "Kapat",
    gift: "Hediye notu ekle", edit: "Hediye notunu düzenle", note: "Hediye notu",
    hint: "Notun, bilgi talebine eklenir.", ask: "Bilgi al", askNote: "Notumla bilgi al",
    request: "Bu tasarım ve aşağıdaki notla hediye etme seçenekleri hakkında bilgi alabilir miyim?",
  },
  en: {
    products: "Products", path: "Breadcrumb", scent: "Fragrance", wear: "Clothing", set: "Set",
    concept: "Design preview", gallery: "Gallery", photo: "Photo",
    polo: "Polo shirt", shirt: "Shirt", trouser: "Trousers", box: "Box", perfume: "Fragrance",
    zoom: "Zoom in", fit: "Fit to screen", product: "Product view", pose: "Pose",
    model: "Model", weave: "Fabric texture", closeUp: "Bottle detail",
    previous: "Previous photo", next: "Next photo", expand: "Enlarge photo", close: "Close",
    gift: "Add a gift note", edit: "Edit gift note", note: "Gift note",
    hint: "Your note will be included in your enquiry.", ask: "Enquire", askNote: "Enquire with note",
    request: "Could you tell me more about this design and the option to include the gift note below?",
  },
  de: {
    products: "Produkte", path: "Seitenpfad", scent: "Duft", wear: "Kleidung", set: "Set",
    concept: "Designvorschau", gallery: "Galerie", photo: "Foto",
    polo: "Poloshirt", shirt: "Hemd", trouser: "Hose", box: "Box", perfume: "Parfüm",
    zoom: "Vergrößern", fit: "Einpassen", product: "Produktansicht", pose: "Pose",
    model: "Model", weave: "Stoffstruktur", closeUp: "Flakondetail",
    previous: "Vorheriges Foto", next: "Nächstes Foto", expand: "Foto vergrößern", close: "Schließen",
    gift: "Grußtext hinzufügen", edit: "Grußtext bearbeiten", note: "Grußtext",
    hint: "Dein Text wird deiner Anfrage beigefügt.", ask: "Anfragen", askNote: "Mit Grußtext anfragen",
    request: "Könnten Sie mir mehr über dieses Design sagen? Kann ich den folgenden Grußtext beilegen?",
  },
  fr: {
    products: "Produits", path: "Fil d’Ariane", scent: "Parfum", wear: "Vêtement", set: "Coffret",
    concept: "Aperçu de la création", gallery: "Galerie", photo: "Photo",
    polo: "Polo", shirt: "Chemise", trouser: "Pantalon", box: "Boîte", perfume: "Parfum",
    zoom: "Agrandir", fit: "Vue entière", product: "Vue du produit", pose: "Pose",
    model: "Mannequin", weave: "Texture du tissu", closeUp: "Détail du flacon",
    previous: "Photo précédente", next: "Photo suivante", expand: "Agrandir la photo", close: "Fermer",
    gift: "Joindre un mot", edit: "Modifier le mot", note: "Message cadeau",
    hint: "Votre mot sera joint à votre demande.", ask: "Se renseigner", askNote: "Demande avec mon mot",
    request: "Pourriez-vous me renseigner sur cette création et la possibilité de joindre ce mot au cadeau ?",
  },
};

type Props = { product: Product; locale: Locale };
const pad = (value: number) => String(value).padStart(2, "0");

type ViewerProps = {
  src: string;
  alt: string;
  locale: Locale;
  beginSwipe: (event: TouchEvent) => void;
  endSwipe: (event: TouchEvent) => void;
};

function Viewer({ src, alt, locale, beginSwipe, endSwipe }: ViewerProps) {
  const t = text[locale];
  const [zoomed, setZoomed] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const moved = useRef(false);
  const focus = useRef({ x: 0.5, y: 0.5 });
  const action = zoomed ? t.fit : t.zoom;

  // Let the browser pan larger images natively, including touch inertia.
  useLayoutEffect(() => {
    const panel = viewport.current;
    if (!zoomed || !panel) return;
    panel.querySelector("button")?.focus({preventScroll: true});
    panel.scrollLeft = focus.current.x * panel.scrollWidth - panel.clientWidth / 2;
    panel.scrollTop = focus.current.y * panel.scrollHeight - panel.clientHeight / 2;
  }, [zoomed]);

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail && moved.current) return;
    const panel = viewport.current;
    const image = panel?.querySelector("img");
    focus.current = { x: .5, y: .5 };
    if (panel && image && image.naturalWidth && event.detail && !zoomed) {
      const box = panel.getBoundingClientRect();
      const fit = Math.min(box.width / image.naturalWidth, box.height / image.naturalHeight);
      focus.current = {
        x: .5 + (event.clientX - box.left - box.width / 2) / (image.naturalWidth * fit),
        y: .5 + (event.clientY - box.top - box.height / 2) / (image.naturalHeight * fit),
      };
    }
    setZoomed(!zoomed);
  }

  return <>
    <button type="button" className={styles.zoom} aria-label={action}
      onClick={() => {focus.current = {x: .5, y: .5}; setZoomed(!zoomed);}}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="10" cy="10" r="7.4"/><path d="M15.5 15.5L22 22M6 10h8"/>
        {!zoomed && <path d="M10 6v8"/>}
      </svg>
      {action}
    </button>
    <div className={styles.fullImage} ref={viewport} data-zoomed={zoomed}
      onTouchStart={zoomed ? undefined : beginSwipe} onTouchEnd={zoomed ? undefined : endSwipe}
      onKeyDown={event => {
        if (!zoomed || !event.shiftKey || !event.key.startsWith("Arrow")) return;
        event.preventDefault();
        event.stopPropagation();
        event.currentTarget.scrollBy({
          left: event.key === "ArrowLeft" ? -80 : event.key === "ArrowRight" ? 80 : 0,
          top: event.key === "ArrowUp" ? -80 : event.key === "ArrowDown" ? 80 : 0,
        });
      }}>
      <button type="button" aria-label={action + " · " + alt} onClick={toggle}
        onPointerDown={event => {
          moved.current = false;
          const panel = viewport.current;
          if (!zoomed || !panel || event.pointerType === "touch" || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, y: event.clientY, left: panel.scrollLeft, top: panel.scrollTop };
        }}
        onPointerMove={event => {
          const panel = viewport.current;
          const origin = drag.current;
          if (!origin || !panel) return;
          const dx = origin.x - event.clientX;
          const dy = origin.y - event.clientY;
          if (Math.abs(dx) + Math.abs(dy) > 4) moved.current = true;
          panel.scrollTo(origin.left + dx, origin.top + dy);
        }}
        onLostPointerCapture={() => { drag.current = null; }}>
        <Image src={src + ".webp"} alt={alt} fill loading="eager" draggable={false}
          onLoad={({ currentTarget: image }) => {
            viewport.current?.style.setProperty("--ratio", String(image.naturalWidth / image.naturalHeight));
          }}/>
      </button>
    </div>
  </>;
}

function watchAnchor(update:()=>void){
  window.addEventListener("hashchange",update);
  return ()=>window.removeEventListener("hashchange",update);
}

function Gallery({ product, locale }: Props) {
  const t = text[locale];
  const openModel=useSyncExternalStore(watchAnchor,()=>location.hash==="#model",()=>false);
  const [picked, setIndex] = useState<number|null>(null);
  const index=picked??(openModel&&product.model?1:0);
  const [expanded, setExpanded] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const { photos, name } = product;
  const count = photos.length;
  const src = photos[index];
  const strip = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const row = strip.current;
    const item = row?.children[index] as HTMLElement | undefined;
    if (!row || !item || row.scrollHeight <= row.clientHeight) return;
    const y = item.offsetTop;
    if (y < row.scrollTop || y + item.offsetHeight > row.scrollTop + row.clientHeight) {
      row.scrollTop = y - (row.clientHeight - item.offsetHeight) / 2;
    }
  }, [index]);
  const position = pad(index + 1) + " / " + pad(count);
  function label(photo: string, i: number) {
    if (i === 0) return t.product;
    if (product.kind === "wear" && /-(model|side|back|front|move)$/.test(photo)) {
      return (product.model || t.model) + " · " + t.pose + " " + i;
    }
    if (photo.endsWith("-weave")) return t.weave;
    if (product.kind === "scent" && photo.endsWith("-close")) return t.closeUp;
    return t.photo + " " + (i + 1);
  }
  const description = label(src, index);
  const alt = name + " · " + description;

  function step(direction: number) {
    setIndex((index + direction + count) % count);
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

  return <section id="model" className={styles.gallery} aria-label={t.gallery}
    onKeyDown={event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      // A new photo remounts the viewer. Keep focus on a persistent direction control.
      if (expanded && (event.target as HTMLElement).closest(`[data-zoomed], .${styles.zoom}`)) {
        const controls = modal.current?.querySelectorAll<HTMLButtonElement>("." + styles.arrows + " button");
        controls?.[event.key === "ArrowRight" ? 1 : 0]?.focus({preventScroll: true});
      }
      step(event.key === "ArrowRight" ? 1 : -1);
    }}>
    <div className={styles.frame}>
      <button type="button" className={styles.image} aria-haspopup="dialog"
        aria-label={t.expand + " · " + alt} onTouchStart={beginSwipe} onTouchEnd={endSwipe}
        onClick={() => {setExpanded(true); modal.current?.showModal();}}>
        <picture key={src}>
          {!expanded && <source sizes="(max-width: 800px) 92vw, (max-width: 1440px) 44vw, 640px"
            srcSet={candidates(src)}/>}
          <Image src={src + ".webp"} alt={alt} fill loading="eager" fetchPriority="high"
            onLoad={({ currentTarget: img }) => {
              if (img.naturalHeight) img.parentElement?.style.setProperty("--ratio", String(img.naturalWidth / img.naturalHeight));
            }}/>
        </picture>
        <span className={styles.expand}>
          <svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>
          </svg>
        </span>
      </button>
      <span className={styles.count} aria-hidden="true">{position}</span>
    </div>
    {count > 1 && <div className={styles.controls}>
      <div ref={strip} className={styles.thumbs} style={{"--photos": count} as CSSProperties}>
        {photos.map((photo, i) =>
          <button type="button" key={photo} aria-label={label(photo, i)}
            aria-pressed={index === i} onClick={() => setIndex(i)}>
            <Image src={photo + "-144.webp"} alt="" width={64} height={64} fetchPriority="low"/>
          </button>
        )}
      </div>
      <div className={styles.legend}>
        <span aria-live="polite" aria-atomic="true">{description}</span>
        <div className={styles.arrows}>{arrows}</div>
      </div>
    </div>}
    <dialog ref={modal} className={styles.lightbox} aria-label={name}
      onClose={() => setExpanded(false)} onClick={e => { if (e.target === e.currentTarget) modal.current?.close(); }}>
      <button className={styles.close} type="button" aria-label={t.close} onClick={() => modal.current?.close()}>
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4l14 14M4 18 18 4"/>
        </svg>
      </button>
      {expanded && <Viewer key={src} src={src} alt={alt} locale={locale} beginSwipe={beginSwipe} endSwipe={endSwipe}/>}
      <div className={styles.caption}>
        <span aria-live="polite" aria-atomic="true">{position} · {description}</span>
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
  return <article className={"shell " + styles.detail} data-kind={product.kind} data-category={product.category} aria-labelledby="product-name">
    <nav className={styles.crumb} aria-label={t.path}>
      <a href={"/" + locale + "/"}>NARD</a>
      <a href={"/" + locale + "/products/"}>{t.products}</a>
      <span aria-current="page">{product.name}</span>
    </nav>
    <div className={styles.spread}>
      <Gallery key={product.id} product={product} locale={locale}/>
      <div className={styles.copy}>
        <p className={styles.category}>
          {t[product.category ?? product.kind]}{product.concept && <span>{t.concept}</span>}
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
