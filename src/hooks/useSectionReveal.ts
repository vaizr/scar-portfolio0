import type { RefObject } from "react";
import { gsap, useGSAP } from "../lib/gsap";

/**
 * Headings slide up out of a mask ([data-mask]); cards and blocks
 * ([data-reveal]) settle in once. Both are skipped for reduced motion.
 */
export function useSectionReveal(scope: RefObject<HTMLElement>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) => {
          gsap.from(el, {
            yPercent: 115,
            duration: 1,
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 32,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope }
  );
}
