"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import styles from "./ScentGuide.module.css";

function recommend([mood, scent, texture]: number[]) {
  if (mood === 2) return "sovereign";
  if (scent === 0) return "spikenard";
  return texture === 0 ? "polo" : "sovereign";
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 26 14" width="26" height="14" fill="none">
      <path d="M1 7h23m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export default function ScentGuide() {
  const locale = useLocale();
  const t = useTranslations("Studio");
  const p = useTranslations("Products");
  const q = useTranslations("Quiz");
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);
  const complete = index === 3;
  const step = index + 1;

  const result = {
    spikenard: { name: p("perfumeTitle"), copy: p("perfumeDesc"), image: "/perfume-480.webp" },
    polo: { name: p("poloTitle"), copy: p("poloDesc"), image: "/polo-480.webp" },
    sovereign: { name: q("matchPack"), copy: q("packDesc"), image: "/atelier/sovereign-480.webp" },
  };
  const match = recommend(answers);
  const selection = result[match];

  useEffect(() => {
    if (!interacted.current || !title.current) return;
    title.current.focus({ preventScroll: true });
    title.current.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [index]);

  function choose(answer: number) {
    interacted.current = true;
    setAnswers([...answers.slice(0, index), answer]);
    setIndex(index + 1);
  }

  return (
    <div className={styles.panel}>
      <div className={styles.progress}>
        <span id="guide-progress">
          {complete ? t("yourSelection") : t("step", { current: step, total: 3 })}
        </span>
        <div className={styles.scale} aria-hidden="true">
          {[0, 1, 2].map((part) => <i key={part} data-lit={part <= index} />)}
        </div>
      </div>
      <div key={index} className={styles.stage}>
        <h3 ref={title} tabIndex={-1} className={styles.title} id="guide-question" aria-describedby="guide-progress">
          {complete ? selection.name : t(`question${step}`)}
        </h3>
        {complete ? (
          <div className={styles.result}>
            <Image src={selection.image} width={164} height={164} alt="" />
            <p>{selection.copy}</p>
            <a className={styles.link} href={"/"+locale+"/"+match+"/"}>
              {t("seeDetails")} <Arrow />
            </a>
          </div>
        ) : (
          <div role="group" aria-labelledby="guide-question">
            {[0, 1, 2].map((choice) => (
              <button
                className={styles.answer}
                key={choice}
                type="button"
                aria-current={answers[index] === choice ? "true" : undefined}
                onClick={() => choose(choice)}
              >
                <span className={styles.number} aria-hidden="true">0{choice + 1}</span>
                <span>{t(`answer${step}${choice + 1}`)}</span>
                <Arrow />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className={styles.tools}>
        {index === 0 ? (
          <span>{t("guidePrivacy")}</span>
        ) : (
          <button type="button" onClick={() => setIndex(index - 1)}>{t("back")}</button>
        )}
        {complete && (
          <button type="button" onClick={() => { setAnswers([]); setIndex(0); }}>
            {t("restart")}
          </button>
        )}
      </div>
    </div>
  );
}
