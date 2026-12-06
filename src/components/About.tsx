import { useRef } from "react";
import { ABOUT_PARAGRAPHS } from "../config/site";
import { useSectionReveal } from "../hooks/useSectionReveal";
import DiscordLink from "./DiscordLink";
import SectionHeading from "./SectionHeading";
import VoxelStack from "./VoxelStack";

export default function About() {
  const root = useRef<HTMLElement>(null);
  useSectionReveal(root);

  return (
    <section className="section about" id="about" ref={root} aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__copy">
          <SectionHeading id="about-title">BEHIND THE DEVELOPER</SectionHeading>
          {ABOUT_PARAGRAPHS.map((p, i) => (
            <p key={i} className="about__p" data-reveal data-delay={i * 0.08}>
              {p}
            </p>
          ))}
          <div data-reveal data-delay="0.2">
            <DiscordLink className="btn btn--primary">Let's talk</DiscordLink>
          </div>
        </div>
        <div className="about__visual" data-reveal>
          <VoxelStack />
        </div>
      </div>
    </section>
  );
}
