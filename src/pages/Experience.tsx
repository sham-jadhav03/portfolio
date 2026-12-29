import { Download } from "lucide-react";
import { SectionHeading } from "../components/Brand";
import { githubActivity } from "../data/contributions";
import { RESUME_DOWNLOAD_URL } from "../data/profile";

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
      <article className="role" id="open-source" aria-labelledby="open-source-title">
        <div>
          <h3 id="open-source-title">Open source &amp; team projects</h3>
          <p className="mono">Feb 2026 – Present</p>
        </div>
        <div>
          <h4>GitHub contributions</h4>
          <p>
            I’ve opened <strong>{githubActivity.opened} pull requests</strong> across
            public and private repositories. <strong>{githubActivity.merged} have been merged</strong>{" "}
            and {githubActivity.open} are still open.
          </p>
          <p>
            I fixed a React memory leak in AsyncAPI, added a warning for empty
            imports in AgentMemory, and wrote regression tests to prevent blank
            problem reports in Agent Orchestrator.
          </p>
        </div>
      </article>
    </section>
  );
}
