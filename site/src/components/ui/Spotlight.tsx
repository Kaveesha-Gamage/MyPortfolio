"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";

type Props = { children: ReactNode; className?: string; as?: "div" | "article" | "li" };

/** Panel with a border light that follows the pointer. Pure CSS variables, no re-renders. */
export function Spotlight({ children, className, as: Tag = "div" }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  function onMove(e: PointerEvent<HTMLElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <Tag
      ref={ref as never}
      onPointerMove={onMove}
      className={`spotlight ${className ?? ""}`}
    >
      {children}
    </Tag>
  );
}
