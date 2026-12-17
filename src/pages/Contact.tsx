import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { MatrixLabel } from "../components/Brand";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL, X_URL } from "../data/profile";

const socials = [
  { name: "GitHub", url: GITHUB_URL },
  { name: "LinkedIn", url: LINKEDIN_URL },
  { name: "X", url: X_URL },
  { name: "Resume", url: RESUME_URL },
];

export default function Contact() {
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setMessage("Email copied");
    } catch {
      setMessage("Select the address to copy it manually.");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 3000);
  }

  return (
    <section id="contact" className="contact">
      <canvas data-model="contact" aria-hidden="true" />
      <div className="container">
        <h2><span className="heading-text">Let’s talk</span><span className="period">.</span></h2>
        <p>I’m open to full-stack, backend, and AI engineering roles.</p>
        <div className="email-row">
          <svg className="contact-arrow" viewBox="0 0 170 104" fill="none" aria-hidden="true">
            <path pathLength="1" d="M6 7C-1 65 38 95 74 71C101 53 76 27 55 48C31 73 83 119 158 61" />
            <path pathLength="1" d="M131 64Q152 58 162 58Q158 71 151 83" />
          </svg>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button onClick={copyEmail} className="icon-button" aria-label="Copy email address">
            {message === "Email copied" ? <Check size={21} /> : <Copy size={21} />}
          </button>
          <span role="status">{message}</span>
        </div>
        <div className="contact-links">
          {socials.map(({ name, url }) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer">
              <MatrixLabel>{name}</MatrixLabel> <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
