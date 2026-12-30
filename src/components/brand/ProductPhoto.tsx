"use client";

import Image from "next/image";
import { useRef } from "react";
import { useTranslations } from "next-intl";

export default function ProductPhoto({src, name, wide = false}: {src:string; name:string; wide?:boolean}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const t = useTranslations("Atelier");
  return <>
    <div className="photograph">
      <picture>
        <source srcSet={`/${src}-480.webp 480w, /${src}-768.webp 768w, /${src}.webp ${src.startsWith("atelier/") ? 1100 : 1024}w`}
          sizes={wide ? "(max-width: 800px) 95vw, 54vw" : "(max-width: 800px) 95vw, 42vw"} />
        <Image src={`/${src}.webp`} width={1024} height={1024} alt={name} />
      </picture>
      <button type="button" className="expand" aria-label={t("zoom",{name})} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M8.25 2a6.25 6.25 0 1 0 .01 0M13 13l5 5M5 8.25h6.5m-3.25-3.25v6.5"/></svg></button>
    </div>
    <dialog aria-label={name} className="gallery" ref={dialog} onClick={event => {
      if (event.target === dialog.current) dialog.current?.close();
    }}>
      <figure>
        <Image src={`/${src}.webp`} width={1024} height={1024} alt={name} />
        <figcaption>{name}</figcaption>
        <button type="button" className="close" aria-label={t("close")} onClick={() => dialog.current?.close()}>
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.3"><path d="m5 5 14 14M19 5 5 19"/></svg>
        </button>
      </figure>
    </dialog>
  </>;
}
