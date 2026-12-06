import type { MouseEvent } from "react";
import { BRAND, NAV } from "../config/site";
import { scrollToId } from "../lib/scroll";
import DiscordLink from "./DiscordLink";
import { DiscordIcon } from "./Icons";

export default function Footer() {
  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="footer__brand">{BRAND.wordmark}</p>
          <p className="footer__sub">Minecraft Server Developer &amp; Discord Developer.</p>
        </div>
        <nav aria-label="Footer" className="footer__nav">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)}>
              {n.label}
            </a>
          ))}
        </nav>
        <DiscordLink className="footer__discord">
          <DiscordIcon size={20} />
          Discord
        </DiscordLink>
      </div>
      <p className="footer__copy container">© {BRAND.year} ScarDev. All Rights Reserved.</p>
    </footer>
  );
}
