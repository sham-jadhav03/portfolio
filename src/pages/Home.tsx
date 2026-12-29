import { ArrowDown, ArrowUpRight, MapPin, Pause, Play } from "lucide-react";
import {
  SiBun, SiDocker, SiGithub, SiMongodb, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython,
  SiReact, SiTypescript, SiKubernetes, SiRedis,
} from "@icons-pack/react-simple-icons";
import { LinkedInIcon, MatrixLabel } from "../components/Brand";
import Computer from "../components/Computer";
import { GITHUB_URL, LINKEDIN_URL } from "../data/profile";

const STACK = [
  { Icon: SiTypescript, name: "TypeScript" },
  { Icon: SiReact, name: "React" },
  { Icon: SiNextdotjs, name: "Next.js" },
  { Icon: SiNodedotjs, name: "Node.js" },
  { Icon: SiBun, name: "Bun.js" },
  { Icon: SiPython, name: "Python" },
  { Icon: SiMongodb, name: "MongoDB" },
  { Icon: SiPostgresql, name: "PostgreSQL" },
  { Icon: SiDocker, name: "Docker" },
  { Icon: SiKubernetes, name: "Kubernetes" },
  { Icon: SiRedis, name: "Redis" },
  { Icon: null, name: "AWS" },
];

function TechStrip() {
  return (
    <div className="stack-band">
      <div className="stack-shell">
        <div className="stack-window" role="region" aria-label="Core technologies" tabIndex={0}>
          <div className="stack-track">
            <ul>
              {STACK.map(({ Icon, name }) => (
                <li key={name}>
                  {Icon ? <Icon size={26} aria-hidden="true" /> : <span className="aws-icon" aria-hidden="true" />}
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <button type="button" className="stack-toggle icon-button" aria-label="Pause technology strip">
          <Pause size={15} fill="currentColor" aria-hidden="true" />
          <Play size={15} fill="currentColor" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <section id="home" aria-labelledby="name">
      <div className="hero container">
        <canvas className="pixel-wave" data-model="wave" aria-hidden="true" />
        <div className="intro">
          <div className="hero-status mono">
            <span className="status-dot" /> <MatrixLabel>Available for work</MatrixLabel>
            <span className="location"><MapPin size={15} aria-hidden="true" /> India</span>
          </div>
          <h1 id="name" aria-label="Ghansham Jadhav">
            <span className="name-line"><span className="name-text">Ghansham</span></span><br />
            <span className="surname">
              <span className="name-line"><span className="name-text">Jadhav</span><span className="period">.</span></span>
              <svg className="signature-line" viewBox="0 0 350 28" preserveAspectRatio="none" aria-hidden="true">
                <path fill="currentColor" d="M3 19C63 6 230-8 342 8Q352 10 346 14C228 7 145 12 10 25Q-3 27 3 19Z" />
                <path fill="currentColor" d="M65 22C162 9 259 13 305 19Q310 21 303 22C223 18 155 18 68 26Z" />
              </svg>
              <svg className="name-accent" viewBox="0 0 60 60" fill="none" aria-hidden="true">
                <path pathLength="1" d="M6 27Q10 15 17 5" />
                <path pathLength="1" d="M18 38Q32 24 48 18" />
                <path pathLength="1" d="M26 53Q38 49 55 51" />
              </svg>
            </span>
          </h1>
          <p className="intro-copy">
            <strong>Backend engineer</strong> building AI search tools and real‑time
            workspaces. I contribute to <a href="#open-source">AsyncAPI and AgentMemory</a>.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              View work <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className="button secondary" href="#contact">
              Get in touch <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <div className="social-icons">
              <a className="icon-button" href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <SiGithub size={22} aria-hidden="true" />
              </a>
              <a className="icon-button" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
            </div>
          </div>
        </div>
        <Computer />
      </div>
      <TechStrip />
    </section>
  );
}
