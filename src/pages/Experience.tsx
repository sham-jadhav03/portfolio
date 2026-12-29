import { ArrowUpRight, Download, GitMerge, GitPullRequest } from "lucide-react";
import { SectionHeading } from "../components/Brand";
import { contributions } from "../data/contributions";
import { RESUME_DOWNLOAD_URL } from "../data/profile";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

function OpenSource() {
  return (
    <article className="role" id="open-source" aria-labelledby="open-source-title">
      <div className="source-intro">
        <h3 id="open-source-title">Open source</h3>
        <p className="mono">Selected pull requests</p>
        <p>I work on React interfaces and command-line tools. I also write regression tests for the edge cases I find.</p>
      </div>
      <div>
        {(["merged", "open"] as const).map(status => {
          const entries = contributions.filter(entry => entry.status === status);
          const Icon = status === "merged" ? GitMerge : GitPullRequest;
          if (!entries.length) return null;
          return (
            <div key={status} className="contribution-group" data-status={status}>
              <h4>
                <Icon size={19} aria-hidden="true" />
                {status === "merged" ? "Merged" : "Open"} <span>({entries.length})</span>
              </h4>
              <ul className="contributions">
                {entries.map(({ project, repository, number, date, summary }) => (
                  <li key={`${repository}/${number}`}>
                    <a href={`https://github.com/${repository}/pull/${number}`} target="_blank" rel="noopener noreferrer">
                      <strong>{project}</strong>
                      <span className="pr-link">#{number} <ArrowUpRight size={16} aria-hidden="true" /></span>
                      <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
                      <span className="pr-summary">{summary}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </article>
  );
}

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
      <OpenSource />
    </section>
  );
}
