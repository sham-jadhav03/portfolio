import { ArrowUpRight, Download } from "lucide-react";
import { SectionHeading } from "../components/Brand";
import { RESUME_DOWNLOAD_URL } from "../data/profile";

const contributions = [
  { number: 3002, label: "Report validation" },
  { number: 2934, label: "Empty board actions" },
];

export default function Experience() {
  return (
    <section id="experience" className="container section">
      <div className="section-bar">
        <SectionHeading>Experience</SectionHeading>
        <a className="text-link" href={RESUME_DOWNLOAD_URL} download>
          <Download size={17} aria-hidden="true" /> Download resume
        </a>
      </div>
      <article className="role">
        <div>
          <h3>Nexvia Technologies</h3>
          <p className="mono">Oct 2026 – Nov 2026</p>
        </div>
        <div>
          <h4>Full-Stack Development Intern</h4>
          <p>
            I built a marketplace with separate dashboards for buyers, vendors, and
            admins. I integrated Razorpay and Stripe, added product search with
            Elasticsearch, and used Redis to cache API responses.
          </p>
          <p>
            I also built a collaborative editor with Yjs and Tiptap. I optimized
            WebSocket updates and used Redis to keep edits in sync across servers.
          </p>
        </div>
      </article>
      <article className="role">
        <div>
          <h3>Agent Orchestrator</h3>
          <p className="mono">Jul 2026 – Sep 2026</p>
        </div>
        <div>
          <h4>Open Source Contributor</h4>
          <p>
            I fixed a bug that let people submit empty problem reports and added
            tests for whitespace-only input. I also adjusted the React header
            so the main actions stand out on an empty board.
          </p>
          <div className="contributions">
            {contributions.map(({ number, label }) => (
              <a key={number} className="text-link" target="_blank" rel="noopener noreferrer"
                href={`https://github.com/OrchestratorInc/agent-orchestrator/pull/${number}`}>
                {label} #{number} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
