import { useRef } from "react";
import { PRINCIPLES } from "../config/site";
import { gsap, useGSAP } from "../lib/gsap";
import { useSectionReveal } from "../hooks/useSectionReveal";
import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";

/**
 * On wide screens the section pins and the five principles slide past along
 * a rail. On small screens or with reduced motion they simply stack.
 */
export default function Approach() {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  useSectionReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        const section = root.current;
        const vp = viewport.current;
        const tr = track.current;
        const bar = fill.current;
        if (!section || !vp || !tr || !bar) return;
        section.classList.add("is-pinned");
        const distance = () => Math.max(0, tr.scrollWidth - vp.clientWidth);
        gsap.to(tr, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              bar.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
        return () => {
          section.classList.remove("is-pinned");
          bar.style.transform = "";
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section className="approach" id="approach" ref={root} aria-labelledby="approach-title">
      <div className="approach__pin">
        <div className="container approach__head">
          <SectionHeading id="approach-title">BUILT WITH PASSION. DESIGNED WITH PURPOSE.</SectionHeading>
        </div>
        <div className="approach__viewport" ref={viewport}>
          <ol className="approach__track" ref={track}>
            {PRINCIPLES.map((p) => (
              <li key={p.id} className="principle">
                <div className="notch-border">
                  <div className="notch-inner principle__inner">
                    <span className="tile">
                      <Icon name={p.icon} size={26} />
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="container">
          <div className="rail" aria-hidden="true">
            <span className="rail__fill" ref={fill} />
          </div>
        </div>
      </div>
    </section>
  );
}
