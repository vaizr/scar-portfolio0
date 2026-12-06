import { useRef } from "react";
import { SKILL_GROUPS, type SkillGroup } from "../config/site";
import { useSectionReveal } from "../hooks/useSectionReveal";
import { useTilt } from "../hooks/useTilt";
import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";

function SkillCard({ group, delay }: { group: SkillGroup; delay: number }) {
  const tilt = useTilt<HTMLDivElement>(5);
  return (
    <article
      className={`skill skill--${group.id}`}
      data-reveal
      data-delay={delay}
    >
      <div className="notch-border tilt" ref={tilt}>
        <div className="notch-inner skill__inner">
          <div className="skill__head">
            <span className="tile">
              <Icon name={group.icon} size={26} />
            </span>
            <h3>{group.title}</h3>
          </div>
          <ul className="skill__list">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function Expertise() {
  const root = useRef<HTMLElement>(null);
  useSectionReveal(root);
  return (
    <section className="section expertise" id="expertise" ref={root} aria-labelledby="expertise-title">
      <div className="container">
        <SectionHeading id="expertise-title">MY EXPERTISE</SectionHeading>
        <div className="skills">
          {SKILL_GROUPS.map((g, i) => (
            <SkillCard key={g.id} group={g} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
