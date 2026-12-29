import { ArrowLeft, ArrowRight, ArrowUpRight, CircleCheck, FlaskConical } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { projects, type Project } from "../data/projects";
import Dialog from "./Dialog";

function Links({ project, details }: { project: Project; details?: boolean }) {
  if (!project.code && !project.demo && !project.release) return null;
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
      {project.release && (
        <a href={project.release.run} target="_blank" rel="noopener noreferrer"
          aria-label={`View the successful ${project.title} release on GitHub Actions`}>
          <CircleCheck size={16} aria-hidden="true" /> Release run
        </a>
      )}
      {details && project.release && (
        <a href={project.release.rehearsal} target="_blank" rel="noopener noreferrer"
          aria-label="View the deliberate test failure that blocked publishing on GitHub Actions">
          <FlaskConical size={16} aria-hidden="true" /> Failure test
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
      {project.cover && (
        <div className={`cover ${project.cover}`} aria-hidden="true">
          <span className="cover-art" />
          <canvas data-model={project.cover} />
          <span className="mono">{project.area}</span>
          <span className="case-cue">View case study <ArrowUpRight size={15} /></span>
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

interface DetailsProps {
  index: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export function ProjectDetails({ index, onSelect, onClose }: DetailsProps) {
  const project = projects[index];
  const count = projects.length;
  const previous = (index + count - 1) % count;
  const next = (index + 1) % count;
  const controls = (
    <>
      <button className="icon-button" aria-label="Previous project" title={projects[previous].title}
        aria-keyshortcuts="ArrowLeft" onClick={() => onSelect(previous)}>
        <ArrowLeft size={19} aria-hidden="true" />
      </button>
      <span className="case-count" aria-hidden="true">
        {String(index + 1).padStart(2, "0")} <span>/ {String(count).padStart(2, "0")}</span>
      </span>
      <span className="sr-only" role="status">Project {index + 1} of {count}, {project.title}</span>
      <button className="icon-button" aria-label="Next project" title={projects[next].title}
        aria-keyshortcuts="ArrowRight" onClick={() => onSelect(next)}>
        <ArrowRight size={19} aria-hidden="true" />
      </button>
      <span className="case-progress" aria-hidden="true" style={{ scale: `${(index + 1) / count} 1` }} />
    </>
  );
  return (
    <Dialog titleId="project-title" className="case-study" contentKey={project.id}
      controls={controls} onClose={onClose} onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        if (event.target instanceof HTMLAnchorElement) {
          event.currentTarget.querySelector<HTMLButtonElement>(`[aria-keyshortcuts="${event.key}"]`)?.focus();
        }
        onSelect(event.key === "ArrowLeft" ? previous : next);
      }}>
      <div key={project.id} className="case-copy">
        <p className="mono">{project.area}{project.year && ` · ${project.year}`}</p>
        <h2 id="project-title">{project.title}</h2>
        <Links project={project} details />
        <h3>The problem</h3>
        <p>{project.challenge}</p>
        <h3>How I built it</h3>
        <p>{project.approach}</p>
        <div className="case-result">
          <h3>The result</h3>
          <p>{project.result}</p>
        </div>
        <ul className="tags" aria-label="Technologies">
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </Dialog>
  );
}
