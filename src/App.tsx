import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./lib/gsap";
import { setLenis } from "./lib/scroll";
import About from "./components/About";
import Approach from "./components/Approach";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";
import Expertise from "./components/Expertise";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Services from "./components/Services";

export default function App() {
  const [sceneReady, setSceneReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const onSceneReady = useCallback(() => setSceneReady(true), []);
  const onLoaded = useCallback(() => setLoaded(true), []);

  // Lock scrolling until the loader leaves.
  useEffect(() => {
    document.documentElement.classList.toggle("is-loading", !loaded);
  }, [loaded]);

  // Smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    setLenis(lenis);
    lenis.on("scroll", () => ScrollTrigger.update());
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Web fonts change layout; re-measure triggers once they land.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <>
      {!loaded && <Loader sceneReady={sceneReady} onDone={onLoaded} />}
      <Cursor />
      <Navbar />
      <main>
        <Hero introReady={loaded} onSceneReady={onSceneReady} />
        <About />
        <Expertise />
        <Projects />
        <Services />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
