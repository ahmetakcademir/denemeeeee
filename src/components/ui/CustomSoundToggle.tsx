"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import styles from "../layout/Header.module.css";

export default function CustomSoundToggle() {
  const t = useTranslations("Atelier");
  const sound = useRef<{ ctx: AudioContext; volume: GainNode } | null>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    function release() {
      const current = sound.current;
      sound.current = null;
      if (current && current.ctx.state !== "closed") void current.ctx.close();
    }
    function hide() {
      if (document.hidden) { release(); setPlaying(false); }
    }
    document.addEventListener("visibilitychange", hide);
    return () => { document.removeEventListener("visibilitychange", hide); release(); };
  }, []);

  async function toggle() {
    const previous = sound.current;
    if (previous) {
      sound.current = null;
      const {ctx, volume} = previous;
      volume.gain.cancelScheduledValues(ctx.currentTime);
      volume.gain.setTargetAtTime(0, ctx.currentTime, .065);
      window.setTimeout(() => { if (ctx.state !== "closed") void ctx.close(); }, 360);
      setPlaying(false);
      return;
    }

    try {
      // Restore the original two-tone ambience at a softer listening level.
      const ctx = new AudioContext();
      const volume = ctx.createGain();
      volume.gain.value = 0;
      volume.connect(ctx.destination);
      sound.current = {ctx, volume};
      const filter = ctx.createBiquadFilter();
      filter.frequency.value = 150;
      filter.connect(volume);
      for (const hz of [110, 110.4]) {
        const tone = ctx.createOscillator();
        tone.type = hz === 110 ? "sine" : "triangle";
        tone.frequency.value = hz;
        tone.connect(filter);
        tone.start();
      }
      await ctx.resume();
      if (sound.current?.ctx !== ctx) return;
      volume.gain.linearRampToValueAtTime(.042, ctx.currentTime + 1.2);
      setPlaying(true);
    } catch {
      const current = sound.current;
      if (current && current.ctx.state !== "closed") void current.ctx.close();
      sound.current = null;
      setUnavailable(true);
    }
  }

  const label = unavailable ? t("unavailable") : t("sound");
  return <button className={styles.ambience} type="button" aria-pressed={playing}
    disabled={unavailable} onClick={toggle} aria-label={label} title={label}>
    <svg className={styles.wave} aria-hidden="true" width="26" height="24" viewBox="0 0 26 24"
      stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" fill="none">
      {[4,10,17,9,20,12,4].map((height,i) => (
        <line key={i} x1={i*3.8+1.6} x2={i*3.8+1.6} y1={12-height/2} y2={12+height/2}/>
      ))}
      {!playing && <path d="M4 22 22 2" />}
    </svg>
    <span>{t("sound")}</span>
  </button>;
}
