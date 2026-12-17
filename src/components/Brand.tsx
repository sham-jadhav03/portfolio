export default function Brand() {
  return (
    <a className="wordmark" href="#home" aria-label="Ghansham Jadhav, home">
      GJ<span>.</span>
    </a>
  );
}

export function MatrixLabel({ children }: { children: string }) {
  return (
    <span className="matrix-label">
      <span>{children}</span>
      <span aria-hidden="true" />
    </span>
  );
}

export function LinkedInIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.45 8.2v10.4h3.22V9.2H4.45ZM6.06 4a1.88 1.88 0 1 0 0 3.76A1.88 1.88 0 0 0 6.06 4Zm4 5.2v10.4h3.22v-5.15c0-1.36.26-2.68 1.94-2.68 1.65 0 1.68 1.55 1.68 2.76v5.07h3.22v-5.7c0-2.8-.6-4.96-3.87-4.96-1.57 0-2.61.86-3.04 1.67h-.05V9.2h-3.1Z" />
    </svg>
  );
}

export function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="section-heading">
      <span className="emblem" aria-hidden="true">
        <svg width="32" height="32" viewBox="0 0 32 32">
          <path d="M16 0v32M0 16h32M4.7 4.7l22.6 22.6m0-22.6L4.7 27.3" stroke="currentColor" strokeWidth="4.5" />
        </svg>
        <canvas data-model="emblem" />
      </span>
      <span className="heading-text">{children}</span>
    </h2>
  );
}
