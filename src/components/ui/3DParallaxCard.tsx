"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  productType: "perfume" | "polo" | "custom";
  className?: string;
  glowColor?: string;
}

function move(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" || document.documentElement.dataset.reduceMotion === "true" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const element = event.currentTarget;
  const box = element.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  element.style.setProperty("--light-x", (100*x).toFixed(1) + "%");
  element.style.setProperty("--light-y", (100*y).toFixed(1) + "%");
  element.style.setProperty("--tilt-x", (3.2*(.5-y)).toFixed(2) + "deg");
  element.style.setProperty("--tilt-y", (4*(x-.5)).toFixed(2) + "deg");
}

export default function ParallaxCard3D({children, productType, className = "", glowColor}: CardProps) {
  return (
    <div className={"perspective " + className} onPointerMove={move}
      style={glowColor ? {"--accent":glowColor} as CSSProperties : undefined}>
      <div className={"folio " + productType}>{children}</div>
    </div>
  );
}
