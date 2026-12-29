import { useEffect, useState } from "react";
import { ArrowUpRight, Box, CornerDownLeft, PencilLine, Terminal } from "lucide-react";
import { GITHUB_URL, RESUME_URL, SECTIONS } from "../data/profile";
import Dialog from "./Dialog";

const shortcuts = [
  ...SECTIONS.slice(1).map(({ id, label }) => ({ label, href: `#${id}` })),
  { label: "Open source", href: "#open-source" },
  { label: "Resume", href: RESUME_URL },
  { label: "GitHub", href: GITHUB_URL },
];

function Launcher({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const matches = shortcuts.filter(({ label }) => label.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <Dialog titleId="terminal-title" className="launcher" onClose={onClose}>
      <h2 id="terminal-title"><Terminal size={19} /> <span>ghansham@portfolio</span></h2>
      <form onSubmit={(event) => {
        event.preventDefault();
        event.currentTarget.querySelector("a")?.click();
      }}>
        <label>
          <span aria-hidden="true">~ $</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Find a destination"
            placeholder="Where to?"
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        {matches.map(({ href, label }, index) => (
          <a key={href} href={href} onClick={onClose} target={href.startsWith("#") ? undefined : "_blank"} rel="noopener noreferrer">
            {label}{!href.startsWith("#") && <ArrowUpRight size={16} />}
            {index === 0 && <CornerDownLeft size={17} />}
          </a>
        ))}
        {!matches.length && <p role="status">No match. Try “work” or “resume”.</p>}
      </form>
    </Dialog>
  );
}

export default function Computer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function toggle(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        if (!open && document.querySelector("dialog[open]")) return;
        event.preventDefault();
        setOpen((current) => !current);
      }
    }
    window.addEventListener("keydown", toggle);
    return () => window.removeEventListener("keydown", toggle);
  }, [open]);

  return (
    <>
      <button
        className="computer"
        onClick={() => setOpen(true)}
        aria-label="Open quick navigation"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k"
      >
        <img src="/computer.webp" width="1374" height="1145" alt="" fetchPriority="high" />
        <canvas data-model="computer" aria-hidden="true" />
        <canvas className="screen-rain" aria-hidden="true" />
        <span className="screen-hint" aria-hidden="true">&gt;<span>_</span></span>
      </button>
      <div className="art-toggle" role="group" aria-label="Portfolio artwork">
        <button type="button" data-view="3d" aria-pressed="false"><Box size={14} aria-hidden="true" />3D</button>
        <button type="button" data-view="sketch" aria-pressed="true"><PencilLine size={14} aria-hidden="true" />Sketch</button>
      </div>
      {open && <Launcher onClose={() => setOpen(false)} />}
    </>
  );
}
