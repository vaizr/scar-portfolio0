import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { PROJECTS, type Project } from "../config/site";
import { useSectionReveal } from "../hooks/useSectionReveal";
import { useTilt } from "../hooks/useTilt";
import { getLenis } from "../lib/scroll";
import DiscordLink from "./DiscordLink";
import { DiscordIcon, Icon } from "./Icons";
import ProjectVisual from "./ProjectVisual";
import SectionHeading from "./SectionHeading";

function ProjectCard({
  project,
  flip,
  onOpen,
}: {
  project: Project;
  flip: boolean;
  onOpen: (p: Project) => void;
}) {
  const tilt = useTilt<HTMLDivElement>(4);
  return (
    <article
      className={`project${flip ? " project--flip" : ""}`}
      data-reveal
      style={{ "--a": project.accent[0], "--b": project.accent[1] } as CSSProperties}
    >
      <div className="notch-border tilt" ref={tilt}>
        <div className="notch-inner project__inner">
          <div className="project__visual">
            <ProjectVisual project={project} />
          </div>
          <div className="project__info">
            <p className="project__meta">
              <span className="project__index">Project {project.index}</span>
              <span className="project__cat">{project.category}</span>
            </p>
            <h3 className="project__name">{project.name}</h3>
            <p className="project__desc">{project.description}</p>
            <ul className="tags" aria-label={`${project.name} technologies`}>
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onOpen(project)}
              aria-haspopup="dialog"
            >
              View project
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      getLenis()?.stop();
    }
    if (!project && dialog.open) dialog.close();
    return () => {
      if (project) getLenis()?.start();
    };
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      data-lenis-prevent
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {project && (
        <div className="dialog__panel notch">
          <button type="button" className="dialog__close" onClick={onClose} aria-label="Close project details">
            <Icon name="close" size={20} />
          </button>
          <div className="dialog__visual">
            <ProjectVisual project={project} />
          </div>
          <p className="project__cat">{project.category}</p>
          <h3 id="dialog-title" className="project__name">
            {project.name}
          </h3>
          <p className="project__desc">{project.description}</p>
          <ul className="tags" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="dialog__actions">
            {project.url && (
              <a className="btn btn--primary" href={project.url} target="_blank" rel="noopener noreferrer">
                Open project
                <Icon name="arrow" size={18} />
              </a>
            )}
            <DiscordLink className={project.url ? "btn btn--ghost" : "btn btn--primary"}>
              <DiscordIcon size={18} />
              Ask about {project.name}
            </DiscordLink>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Project | null>(null);
  useSectionReveal(root);

  return (
    <section className="section projects" id="projects" ref={root} aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading id="projects-title">PROJECTS I'VE BUILT</SectionHeading>
        <div className="projects__list">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} flip={i % 2 === 1} onOpen={setOpen} />
          ))}
        </div>
      </div>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
