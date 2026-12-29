import { ArrowUpRight, Award, GraduationCap, Users } from "lucide-react";
import { SectionHeading } from "../components/Brand";
import { LEETCODE_URL } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="section container">
      <SectionHeading>About me</SectionHeading>
      <div className="about-grid">
        <div className="bio">
          <p>
            I’m Ghansham, a backend engineer in India specializing in{" "}
            <em>applied AI</em>. I’m finishing my information technology degree in 2027.
          </p>
          <p>
            I build search tools that let readers check an AI answer against
            its sources. My RAG chatbot uses LangGraph and ChromaDB to search
            70 PDFs and cite the exact pages. In ResearchAI, citations appear
            as the answer streams in.
          </p>
          <p>
            I like working through what happens when a connection drops.
            For Syncraft, I tested whether three people could edit the same
            canvas offline and see the same result when they reconnected.
          </p>
          <a className="text-link" href={LEETCODE_URL} target="_blank" rel="noopener noreferrer">
            My LeetCode profile <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="milestones" id="beyond">
          <article>
            <GraduationCap aria-hidden="true" />
            <h3>B.E. in Information Technology</h3>
            <p>Government College of Engineering, Chhatrapati Sambhajinagar · 2023–2027</p>
          </article>
          <article>
            <Users aria-hidden="true" />
            <h3>Co-Head, HackSlash Coding Club</h3>
            <p>Co-led a 15-member club and organized a national hackathon with over 100 participants · Sep 2025 – May 2026</p>
          </article>
          <article>
            <Award aria-hidden="true" />
            <h3>Oracle Certified Generative AI Professional</h3>
            <p>Oracle University · Oct 2025</p>
          </article>
        </div>
      </div>
    </section>
  );
}
