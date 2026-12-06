import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { BRAND } from "../config/site";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import { scrollToId } from "../lib/scroll";
import { hasWebGL } from "../lib/webgl";
import { useIsMobile, usePrefersReducedMotion } from "../hooks/useMedia";
import DiscordLink from "./DiscordLink";
import { Icon } from "./Icons";
import SceneBoundary from "../scene/SceneBoundary";
import VoxelStack from "./VoxelStack";

const HeroScene = lazy(() => import("../scene/HeroScene"));

interface Props {
  introReady: boolean;
  onSceneReady: () => void;
}

export default function Hero({ introReady, onSceneReady }: Props) {
  const section = useRef<HTMLElement>(null);
  const scroll = useRef(0);
  const [active, setActive] = useState(true);
  const webgl = useMemo(() => hasWebGL(), []);
  const reduced = usePrefersReducedMotion();
  const mobile = useIsMobile();

  useEffect(() => {
    if (!webgl) onSceneReady();
  }, [webgl, onSceneReady]);

  // Pause rendering while the hero is off screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Initial hidden state and scroll-linked effects.
  useGSAP(
    () => {
      if (reduced) return;
      gsap.set(".mask__in", { yPercent: 115 });
      gsap.set(".rv", { opacity: 0, y: 24 });
      gsap.to(".hero__wordmark", {
        yPercent: 28,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: section, dependencies: [reduced] }
  );

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          scroll.current = self.progress;
        },
      });
    },
    { scope: section }
  );

  // The single orchestrated moment: headline rises out of its mask, the rest follows.
  useGSAP(
    () => {
      if (!introReady || reduced) return;
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .to(".mask__in", { yPercent: 0, duration: 1.2, stagger: 0.12 })
        .to(".rv", { opacity: 1, y: 0, duration: 0.9, stagger: 0.09 }, "-=0.8");
    },
    { scope: section, dependencies: [introReady, reduced] }
  );

  const fallback = (
    <div className="hero__fallback">
      <VoxelStack label="Minecraft-style blocks" />
    </div>
  );

  return (
    <section className="hero" id="home" ref={section} aria-labelledby="hero-title">
      <div className="hero__scene">
        {webgl ? (
          <SceneBoundary fallback={fallback} onError={onSceneReady}>
            <Suspense fallback={null}>
              <HeroScene
                active={active}
                reduced={reduced}
                mobile={mobile}
                scroll={scroll}
                onReady={onSceneReady}
              />
            </Suspense>
          </SceneBoundary>
        ) : (
          fallback
        )}
        <div className="hero__vignette" aria-hidden="true" />
      </div>

      <div className="hero__wordmark" aria-hidden="true">
        {BRAND.wordmark}
      </div>

      <div className="hero__content container">
        <p className="badge rv">
          <span className="badge__dot" aria-hidden="true" />
          {BRAND.availability}
        </p>

        <h1 id="hero-title" className="hero__title">
          <span className="mask">
            <span className="mask__in">Hey, I'm</span>
          </span>
          <span className="mask">
            <span className="mask__in">ScarDev.</span>
          </span>
        </h1>

        <p className="hero__roles rv">
          {BRAND.roles.map((r) => (
            <span key={r}>{r}</span>
          ))}
        </p>

        <p className="hero__desc rv">{BRAND.heroDescription}</p>

        <div className="hero__cta rv">
          <button type="button" className="btn btn--primary" onClick={() => scrollToId("projects")}>
            Explore my work
            <Icon name="arrow" size={18} />
          </button>
          <DiscordLink className="btn btn--ghost">Contact me</DiscordLink>
        </div>

        <p className="hero__tagline rv">
          <strong>{BRAND.tagline}</strong> {BRAND.intro}
        </p>
      </div>
    </section>
  );
}
