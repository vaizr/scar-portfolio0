import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gsap } from "../lib/gsap";
import { BRAND } from "../config/site";

const CELLS = 24;

interface Props {
  sceneReady: boolean;
  onDone: () => void;
}

export default function Loader({ sceneReady, onDone }: Props) {
  const [progress, setProgress] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const readyRef = useRef(sceneReady);

  useEffect(() => {
    readyRef.current = sceneReady;
  }, [sceneReady]);

  useEffect(() => {
    const el = root.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let value = 0;
    let raf = 0;
    let exiting = false;

    const exit = () => {
      if (!el) {
        onDone();
        return;
      }
      if (reduced) {
        gsap.to(el, { opacity: 0, duration: 0.3, onComplete: onDone });
        return;
      }
      gsap
        .timeline({ onComplete: onDone })
        .to(".loader__content", { opacity: 0, y: -16, duration: 0.4, ease: "power2.in" })
        .to(el, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "-=0.1");
    };

    const frame = () => {
      const t = performance.now() - start;
      // Never block longer than 4s, even if the 3D scene is slow to boot.
      const ready = (readyRef.current && t > 900) || t > 4000;
      const target = ready ? 100 : Math.min(88, (t / 1500) * 88);
      value += (target - value) * 0.14 + (ready ? 0.8 : 0);
      if (value > 99.5) value = 100;
      const shown = Math.floor(value);
      setProgress((prev) => (prev === shown ? prev : shown));
      if (value >= 100 && !exiting) {
        exiting = true;
        exit();
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      if (el) gsap.killTweensOf([el, ".loader__content"]);
    };
  }, [onDone]);

  const filled = Math.round((progress / 100) * CELLS);

  return (
    <div className="loader" ref={root} role="status" aria-live="polite" aria-label="Loading ScarDev portfolio">
      <div className="loader__sparks" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} style={{ "--i": i } as CSSProperties} />
        ))}
      </div>
      <div className="loader__content">
        <div className="loader__word" aria-hidden="true">
          {BRAND.wordmark.split("").map((ch, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {ch}
            </span>
          ))}
        </div>
        <div className="loader__bar" aria-hidden="true">
          {Array.from({ length: CELLS }, (_, i) => (
            <i key={i} className={i < filled ? "on" : ""} />
          ))}
        </div>
        <p className="loader__pct">{progress}%</p>
      </div>
    </div>
  );
}
