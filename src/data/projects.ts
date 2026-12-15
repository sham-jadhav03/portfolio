import { GITHUB_URL } from "./profile";

export interface Project {
  id: string;
  title: string;
  year?: number;
  area: string;
  summary: string;
  stack: string[];
  code?: string;
  demo?: string;
  diagram?: string;
  cover?: "folder" | "editor" | "globe" | "server";
  challenge: string;
  approach: string;
  result: string;
}

export const projects: Project[] = [
  {
    id: "knowledge-base",
    title: "RAG Chatbot",
    year: 2026,
    area: "AI engineering",
    cover: "folder",
    summary: "Ask questions across 70 PDFs and check the exact source pages. I reduced answer latency by 49.2%.",
    stack: ["Next.js", "Python", "LangGraph", "Redis", "ChromaDB", "Node.js", "MongoDB", "FastAPI", "Gemini"],
    code: `${GITHUB_URL}/RAG-ChatBot`,
    demo: "https://rag-chat-bot-rho.vercel.app",
    diagram: "/architecture/rag-architecture.svg",
    challenge: "When a policy is buried in a long PDF, a short answer is useful only if someone can verify it.",
    approach: "I moved embedding and generation from the Node.js API to a Python worker. Redis Streams tracks unfinished jobs so another worker can recover them after a crash. LangGraph retrieves relevant passages from ChromaDB before generating an answer.",
    result: "Answer latency fell by 49.2%. Readers can check the file, page, and excerpt behind each answer across 70 PDFs. I added 28 automated tests across the API, frontend, and worker.",
  },
  {
    id: "codex",
    title: "Codex Browser IDE",
    year: 2025,
    area: "Real-time collaboration",
    cover: "editor",
    summary: "Write, run, and share code with teammates in a browser, with no local setup.",
    stack: ["React", "Node.js", "Socket.io", "WebContainers", "Redis", "Gemini"],
    code: `${GITHUB_URL}/Codex`,
    diagram: "/architecture/codex_architecture.png",
    challenge: "A pair programming session can stall before anyone writes code if the two developers have different local environments.",
    approach: "I used WebContainers to run the project in the browser. Socket.io carries collaboration events between participants, while Redis stores shared session state. I added Gemini for code generation inside the editor.",
    result: "Developers can join the same workspace, collaborate on changes, and run the project without installing its toolchain on their machines.",
  },
  {
    id: "research",
    title: "ResearchAI",
    year: 2026,
    area: "AI search",
    cover: "globe",
    summary: "Search the live web, ask questions about PDFs, and follow citations as answers stream in.",
    stack: ["React", "LangChain", "Gemini", "Tavily", "Node.js", "MongoDB", "SSE", "Mistral"],
    code: `${GITHUB_URL}/ReSearch-AI`,
    diagram: "/architecture/research-ai.svg",
    challenge: "Research often means switching between tabs, PDFs, and a chat window to check where a claim came from.",
    approach: "I connected Tavily search to a LangChain agent. The server streams tokens and tool calls over server-sent events, attaches numbered citations, and keeps the last 10 messages as context.",
    result: "Readers can check sources as the answer arrives. If the connection drops, the stream can resume without repeating text the reader has already seen.",
  },
  {
    id: "saas",
    title: "Multi-Tenant SaaS Backend",
    year: 2026,
    area: "Backend engineering",
    cover: "server",
    summary: "An API that keeps each organization’s data separate and controls access by role.",
    stack: ["TypeScript", "Express", "MongoDB", "Docker", "JWT"],
    code: `${GITHUB_URL}/Saas-Backend`,
    challenge: "A shared SaaS API needs to answer two questions on every request. Which organization owns this data, and what can this user do with it?",
    approach: "I split token verification, tenant resolution, and role checks into middleware. Controllers handle HTTP requests, services apply business rules, and repositories handle MongoDB queries.",
    result: "Each module can reuse the same access checks. Docker Compose provides separate configurations for local development and production.",
  },
  {
    id: "syncraft",
    title: "Syncraft",
    area: "Real-time collaboration",
    summary: "A shared canvas that merges offline edits and turns sticky notes into editable roadmaps.",
    stack: ["TypeScript", "React", "Yjs", "WebSockets", "Node.js", "PostgreSQL", "Redis", "BullMQ"],
    challenge: "Teammates need to keep working through a dropped connection, even when several people change the same canvas offline.",
    approach: "I used Yjs to merge edits, WebSockets to send changes, and Redis pub/sub to synchronize servers. A BullMQ worker handles background tasks. For roadmap generation, I validate the model’s JSON before applying it to the shared canvas.",
    result: "I tested three clients editing offline. After they reconnected, all three converged on the same canvas.",
  },
  {
    id: "tokens",
    title: "Claude Token Reducers",
    year: 2026,
    area: "Developer tools",
    summary: "A Claude skill that sets a response budget for an entire coding session.",
    stack: ["Claude Code", "Markdown"],
    code: `${GITHUB_URL}/Claude_Skills`,
    challenge: "I kept rewriting the same instructions to get concise answers during coding sessions.",
    approach: "I packaged those preferences as a reusable skill. A slash command sets a session-wide budget, accepts a custom limit, or switches to a shorter study mode.",
    result: "One command sets the response style for the rest of a session. It can also restore the default style at any time.",
  },
  {
    id: "canvas",
    title: "Canvas Image Editor",
    year: 2026,
    area: "Browser tools",
    summary: "Edit, resize, and export photos locally without uploading them to a server.",
    stack: ["JavaScript", "Canvas API", "CSS"],
    code: `${GITHUB_URL}/Image-Editor`,
    demo: "https://sham-jadhav03.github.io/Image-Editor/",
    challenge: "Quick edits like resizing a private photo shouldn’t require installing software or sharing a file with a service.",
    approach: "I used the Canvas API and vanilla JavaScript to draw images, apply filters, and preview compression settings in the browser. Animated effects can also be recorded as WebM video.",
    result: "Users can adjust a photo, preview the file size, and save the result without sending the original image off their device.",
  },
];
