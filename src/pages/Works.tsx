import { useState } from "react";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { SectionHeading } from "../components/Brand";
import ProjectCard, { ProjectDetails } from "../components/ProjectCard";
import { GITHUB_URL } from "../data/profile";
import { projects, type Project } from "../data/projects";

export default function Works() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [list, setList] = useState(false);

  return (
    <section id="work" className="container section">
      <div className="section-bar">
        <SectionHeading>Selected work</SectionHeading>
        <div className="view-switch" role="group" aria-label="Project layout">
          <button aria-label="Grid view" aria-pressed={!list} onClick={() => setList(false)}><LayoutGrid size={18} /></button>
          <button aria-label="List view" aria-pressed={list} onClick={() => setList(true)}><List size={19} /></button>
        </div>
      </div>
      <div className={list ? "project-list" : "project-grid"}>
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} number={index + 1}
            compact={list || !project.cover} onOpen={() => setSelected(project)} />
        ))}
      </div>
      <a className="text-link" target="_blank" rel="noopener noreferrer" href={GITHUB_URL}>
        More on GitHub <ArrowUpRight size={17} aria-hidden="true" />
      </a>
      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
