import { BrainCircuit, Braces, Database, PanelsTopLeft, Radio, Server } from "lucide-react";
import { SectionHeading } from "../components/Brand";

const groups = [
  { id: "skill-languages", name: "Languages", Icon: Braces, items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"] },
  { id: "skill-backend", name: "Backend", Icon: Server, items: ["Node.js", "Bun.js", "Express", "FastAPI", "REST APIs", "JWT & RBAC"] },
  { id: "skill-real-time-systems", name: "Real-time systems", Icon: Radio, items: ["WebSockets", "Socket.io", "SSE", "Yjs", "Redis Streams", "BullMQ"] },
  { id: "skill-data-infrastructure", name: "Data & infrastructure", Icon: Database, items: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Docker", "Docker Compose", "GitHub Actions", "Trivy", "AWS"] },
  { id: "skill-ai-engineering", name: "Applied AI engineering", Icon: BrainCircuit, items: ["LangChain", "LangGraph", "RAG", "Gemini API", "ChromaDB", "LangSmith", "Langfuse"] },
  { id: "skill-frontend", name: "Frontend", Icon: PanelsTopLeft, items: ["React", "Next.js", "Redux Toolkit", "Tailwind CSS", "HTML & CSS", "Canvas API", "Three.js", "WebGL", "GSAP", "Playwright"] },
];

function SkillKeys() {
  return (
    <div className="skill-console">
      <SectionHeading>Technical skills</SectionHeading>
      <div className="keypad" role="group" aria-label="Jump to a skill group">
        <div className="key-display" aria-hidden="true">
          <span>Skill index</span>
        </div>
        <div className="keys">
          {groups.map(({ id, name, Icon }, i) => (
            <a key={id} href={`#${id}`} aria-label={name} title={name}>
              <span><small>0{i + 1}</small><Icon aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ToolKit() {
  return (
    <section className="container section" id="skills">
      <SkillKeys />
      <div id="build" className="skills">
        {groups.map(({ id, name, Icon, items }) => (
          <div className="skill" key={id} id={id} tabIndex={-1}>
            <h3><Icon size={22} aria-hidden="true" />{name}</h3>
            <ul className="tags">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
