import { useRef, type CSSProperties } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { usePointerParallax } from "../hooks/useTilt";

type Kind = "grass" | "dirt" | "stone" | "crystal" | "core";

const CUBES: Array<{ x: number; y: number; z: number; k: Kind; float?: boolean }> = [
  { x: -1, y: 0, z: -1, k: "stone" },
  { x: 0, y: 0, z: -1, k: "stone" },
  { x: -1, y: 0, z: 0, k: "stone" },
  { x: 0, y: 0, z: 0, k: "dirt" },
  { x: 1, y: 0, z: 0, k: "stone" },
  { x: -1, y: -1, z: -1, k: "grass" },
  { x: 0, y: -1, z: -1, k: "grass" },
  { x: -1, y: -1, z: 0, k: "grass" },
  { x: 0, y: -1, z: 0, k: "grass" },
  { x: -1, y: -2, z: -1, k: "crystal" },
  { x: 0, y: -2, z: 0, k: "core" },
  { x: 2, y: -2, z: 1, k: "grass", float: true },
  { x: -2, y: -3, z: 1, k: "crystal", float: true },
];

/**
 * Pure CSS 3D cluster of blocks. Used in the About section and as the
 * hero visual when WebGL is unavailable.
 */
export default function VoxelStack({ label }: { label?: string }) {
  const root = useRef<HTMLDivElement | null>(null);
  const parallax = usePointerParallax<HTMLDivElement>(10);
  const scene = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          scene.current,
          { "--sy": "20deg" },
          {
            "--sy": "-50deg",
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div
      className="vstack"
      ref={(el) => {
        root.current = el;
        parallax.current = el;
      }}
      role="img"
      aria-label={label ?? "Decorative stack of Minecraft-style blocks"}
    >
      <div className="vstack__scene" ref={scene}>
        {CUBES.map((c, i) => (
          <div
            key={i}
            className={`vcube vcube--${c.k}${c.float ? " vcube--float" : ""}`}
            style={
              {
                "--x": c.x,
                "--y": c.y,
                "--z": c.z,
                "--d": `${(i % 5) * 0.5}s`,
              } as CSSProperties
            }
          >
            <i className="f f1" />
            <i className="f f2" />
            <i className="f f3" />
            <i className="f f4" />
            <i className="f f5" />
            <i className="f f6" />
          </div>
        ))}
      </div>
    </div>
  );
}
