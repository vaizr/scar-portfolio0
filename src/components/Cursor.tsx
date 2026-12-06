import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

/** Desktop-only custom cursor. Does nothing on touch devices or with reduced motion. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dotEl = dot.current;
    const ringEl = ring.current;
    if (!fine || reduced || !dotEl || !ringEl) return;

    document.documentElement.classList.add("has-cursor");
    gsap.set([dotEl, ringEl], { xPercent: -50, yPercent: -50 });
    const ringX = gsap.quickTo(ringEl, "x", { duration: 0.35, ease: "power3" });
    const ringY = gsap.quickTo(ringEl, "y", { duration: 0.35, ease: "power3" });

    const move = (e: PointerEvent) => {
      dotEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      ringX(e.clientX);
      ringY(e.clientY);
      dotEl.classList.add("is-visible");
      ringEl.classList.add("is-visible");
    };
    const over = (e: PointerEvent) => {
      const target = e.target as Element | null;
      ringEl.classList.toggle("is-hover", !!target?.closest("a, button, [data-cursor]"));
    };
    const leave = () => {
      dotEl.classList.remove("is-visible");
      ringEl.classList.remove("is-visible");
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      gsap.killTweensOf(ringEl);
    };
  }, []);

  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true" />
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
