import { useRef } from "react";
import { SERVICES, type Service } from "../config/site";
import { useSectionReveal } from "../hooks/useSectionReveal";
import { useTilt } from "../hooks/useTilt";
import DiscordLink from "./DiscordLink";
import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";

function ServiceCard({ service, delay }: { service: Service; delay: number }) {
  const tilt = useTilt<HTMLDivElement>(6);
  return (
    <article className={`service service--${service.id}`} data-reveal data-delay={delay}>
      <div className="notch-border tilt" ref={tilt}>
        <div className="notch-inner service__inner">
          <span className="iso" aria-hidden="true">
            <span className="iso__cube">
              <i className="f f1" />
              <i className="f f3" />
              <i className="f f5" />
              <span className="iso__icon">
                <Icon name={service.icon} size={28} />
              </span>
            </span>
          </span>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  const root = useRef<HTMLElement>(null);
  useSectionReveal(root);
  return (
    <section className="section services" id="services" ref={root} aria-labelledby="services-title">
      <div className="container">
        <SectionHeading id="services-title">WHAT I CAN BUILD</SectionHeading>
        <div className="services__grid">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} delay={(i % 3) * 0.08} />
          ))}
        </div>
        <div className="services__cta" data-reveal>
          <p>Have something specific in mind?</p>
          <DiscordLink className="btn btn--primary">Hire me</DiscordLink>
        </div>
      </div>
    </section>
  );
}
