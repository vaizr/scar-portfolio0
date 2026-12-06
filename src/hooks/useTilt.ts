import { useEffect, useRef } from "react";

const FINE = "(hover: hover) and (pointer: fine)";
const REDUCED = "(prefers-reduced-motion: reduce)";

/**
 * 3D card tilt plus a pointer-follow glow. Writes CSS variables
 * (--rx, --ry, --mx, --my) so styling stays in CSS.
 */
export function useTilt<T extends HTMLElement>(max = 7) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia(FINE).matches;
    const reduced = window.matchMedia(REDUCED).matches;
    if (!fine) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!reduced) {
          el.style.setProperty("--rx", `${(0.5 - py) * max * 2}deg`);
          el.style.setProperty("--ry", `${(px - 0.5) * max * 2}deg`);
        }
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
      });
    };
    const leave = () => {
      cancelAnimationFrame(raf);
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [max]);
  return ref;
}

/** Sets --px / --py (degrees) on an element from the pointer position in the window. */
export function usePointerParallax<T extends HTMLElement>(strength = 12) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      !window.matchMedia(FINE).matches ||
      window.matchMedia(REDUCED).matches
    )
      return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--py", `${nx * strength * 2}deg`);
        el.style.setProperty("--px", `${-ny * strength}deg`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, [strength]);
  return ref;
}
