import { useEffect, useState, type MouseEvent } from "react";
import { BRAND, NAV } from "../config/site";
import { scrollToId } from "../lib/scroll";
import DiscordLink from "./DiscordLink";
import { DiscordIcon, Icon } from "./Icons";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("nav-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("nav-open");
    };
  }, [open]);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className={`nav${open ? " is-open" : ""}`}>
      <div className="nav__bar">
        <a href="#home" className="nav__brand" onClick={go("home")} aria-label={`${BRAND.name}, back to top`}>
          <span className="nav__logo" aria-hidden="true" />
          {BRAND.wordmark}
        </a>

        <nav className="nav__links" id="site-nav" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={go(n.id)}
              className={active === n.id ? "is-active" : undefined}
              aria-current={active === n.id ? "true" : undefined}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <DiscordLink className="nav__discord" aria-label="Contact ScarDev on Discord">
          <DiscordIcon size={20} />
          <span>Discord</span>
        </DiscordLink>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
