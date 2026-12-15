import { BrainCircuit, Braces, Database, PanelsTopLeft, Server } from "lucide-react";
import { SectionHeading } from "../components/Brand";

const groups = [
  { name: "Languages", Icon: Braces, items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"] },
  { name: "Frontend", Icon: PanelsTopLeft, items: ["React", "Next.js", "Tailwind CSS", "HTML & CSS", "Canvas API"] },
  { name: "Backend", Icon: Server, items: ["Node.js", "Express", "REST APIs", "JWT & RBAC", "WebSockets", "Socket.io"] },
  { name: "AI engineering", Icon: BrainCircuit, items: ["LangChain", "LangGraph", "RAG", "AI agents", "ChromaDB", "LangSmith", "Langfuse"] },
  { name: "Data & infrastructure", Icon: Database, items: ["PostgreSQL", "MongoDB", "Redis", "Docker", "AWS"] },
];

export default function ToolKit() {
  return (
    <section className="container section" id="skills">
      <SectionHeading>Technical skills</SectionHeading>
      <div id="build" className="skills">
        {groups.map(({ name, Icon, items }) => (
          <div className="skill" key={name}>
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
