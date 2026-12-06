import { useRef } from "react";
import { BRAND } from "../config/site";
import { useSectionReveal } from "../hooks/useSectionReveal";
import { useTilt } from "../hooks/useTilt";
import DiscordLink from "./DiscordLink";
import { DiscordIcon } from "./Icons";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const tilt = useTilt<HTMLDivElement>(5);
  useSectionReveal(root);

  return (
    <section className="section contact" id="contact" ref={root} aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div>
          <SectionHeading id="contact-title">LET'S BUILD SOMETHING AMAZING.</SectionHeading>
          <p className="contact__desc" data-reveal>
            Have an idea or project in mind? Let's connect and turn it into something extraordinary.
          </p>
        </div>
        <div data-reveal data-delay="0.1">
          <div className="notch-border contact__card tilt" ref={tilt}>
            <div className="notch-inner contact__inner">
              <span className="contact__icon">
                <DiscordIcon size={34} />
              </span>
              <p className="contact__brand">{BRAND.wordmark}</p>
              <p className="contact__sub">Discord is the best way to reach me.</p>
              <DiscordLink className="btn btn--primary btn--lg">
                <DiscordIcon size={20} />
                Contact me
              </DiscordLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
