import { useState } from "react";
import { flushSync } from "react-dom";
import { transition } from "../lib/transition";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { SectionHeading } from "../components/Brand";
import ProjectCard, { ProjectDetails } from "../components/ProjectCard";
import { GITHUB_URL } from "../data/profile";
import { projects } from "../data/projects";

export default function Works() {
  const [selected, setSelected] = useState<number | null>(null);
  const [list, setList] = useState(false);
  function changeLayout(next: boolean) {
    if (next !== list) transition("layout", () => flushSync(() => setList(next)));
  }

  return (
    <section id="work" className="container section">
      <div className="section-bar">
        <SectionHeading>Selected work</SectionHeading>
        <div className="view-switch" role="group" aria-label="Project layout">
          <button aria-label="Grid view" aria-pressed={!list} onClick={() => changeLayout(false)}><LayoutGrid size={18} /></button>
          <button aria-label="List view" aria-pressed={list} onClick={() => changeLayout(true)}><List size={19} /></button>
        </div>
      </div>
      <div className={list ? "project-list" : "project-grid"}>
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} number={index + 1}
            compact={list || !project.cover} onOpen={() => setSelected(index)} />
        ))}
      </div>
      <a className="text-link" target="_blank" rel="noopener noreferrer" href={GITHUB_URL}>
        More on GitHub <ArrowUpRight size={17} aria-hidden="true" />
      </a>
      {selected !== null && <ProjectDetails index={selected} onSelect={setSelected} onClose={() => setSelected(null)} />}
    </section>
  );
}
