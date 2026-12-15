import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import type { Project } from "../data/projects";
import Dialog from "./Dialog";

function Links({ project }: { project: Project }) {
  if (!project.code && !project.demo) return null;
  return (
    <div className="project-links">
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${project.title}`}>
          Live demo <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
      {project.code && (
        <a href={project.code} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}>
          <SiGithub size={16} aria-hidden="true" /> Code
        </a>
      )}
    </div>
  );
}

interface CardProps {
  project: Project;
  number: number;
  compact: boolean;
  onOpen: () => void;
}

export default function ProjectCard({ project, number, compact, onOpen }: CardProps) {
  return (
    <article className={compact ? "project row" : "project tile"}>
      {!compact && (
        <div className={`cover ${project.cover}`} aria-hidden="true">
          <span className="cover-art" />
          <span className="mono">{project.area}</span>
        </div>
      )}
      {compact && <span className="index mono">{String(number).padStart(2, "0")}</span>}
      <div className="project-body">
        <h3>
          <button aria-haspopup="dialog" onClick={onOpen}>
            {project.title}<ArrowUpRight size={22} aria-hidden="true" />
          </button>
        </h3>
        <p>{project.summary}</p>
        {!compact && <p className="project-tech mono">{project.stack.slice(0, 4).join("  /  ")}</p>}
      </div>
      <Links project={project} />
    </article>
  );
}

export function ProjectDetails({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <Dialog titleId="project-title" className="case-study" onClose={onClose}>
      <p className="mono">{project.area}{project.year && ` · ${project.year}`}</p>
      <h2 id="project-title">{project.title}</h2>
      <Links project={project} />
      <h3>The problem</h3>
      <p>{project.challenge}</p>
      <h3>How I built it</h3>
      <p>{project.approach}</p>
      <h3>The result</h3>
      <p>{project.result}</p>
      <ul className="tags" aria-label="Technologies">
        {project.stack.map((item) => <li key={item}>{item}</li>)}
      </ul>
      {project.diagram && (
        <a className="diagram" href={project.diagram} target="_blank" rel="noopener noreferrer">
          <img src={project.diagram} alt={`${project.title} system architecture`} />
          Open full diagram <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
    </Dialog>
  );
}
