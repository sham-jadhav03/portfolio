import { BrainCircuit, Braces, Database, PanelsTopLeft, Radio, Server } from "lucide-react";
import { SectionHeading } from "../components/Brand";

const groups = [
  { name: "Languages", Icon: Braces, items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"] },
  { name: "Backend", Icon: Server, items: ["Node.js", "Bun.js", "Express", "FastAPI", "REST APIs", "JWT & RBAC"] },
  { name: "Real-time systems", Icon: Radio, items: ["WebSockets", "Socket.io", "SSE", "Yjs", "Redis Streams", "BullMQ"] },
  { name: "Data & infrastructure", Icon: Database, items: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Docker", "AWS"] },
  { name: "AI engineering", Icon: BrainCircuit, items: ["LangChain", "LangGraph", "RAG", "Gemini API", "ChromaDB", "LangSmith", "Langfuse"] },
  { name: "Frontend", Icon: PanelsTopLeft, items: ["React", "Next.js", "Redux Toolkit", "Tailwind CSS", "HTML & CSS", "Canvas API"] },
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
