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
            I’m Ghansham, a developer based in India. I like working on the parts
            of a product that people notice when they go wrong.
          </p>
          <p>
            How do two people edit the same project in real time? Can a reader
            trace an AI answer back to a specific page? Those questions led me
            to build a collaborative IDE and a document search engine.
          </p>
          <p>
            Right now I’m exploring AI agents with LangGraph, studying distributed
            systems, and practicing algorithms in Java.
          </p>
          <a className="text-link" href={LEETCODE_URL} target="_blank" rel="noopener noreferrer">
            My LeetCode profile <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="milestones" id="beyond">
          <article>
            <GraduationCap aria-hidden="true" />
            <h3>B.E. in Information Technology</h3>
            <p>Government College of Engineering Aurangabad, Chhatrapati Sambhajinagar · 2023–2027</p>
          </article>
          <article>
            <Users aria-hidden="true" />
            <h3>Co-Head, HackSlash Coding Club</h3>
            <p>Led a team of 15 and organized a national hackathon with over 100 participants.</p>
          </article>
          <article>
            <Award aria-hidden="true" />
            <h3>Oracle Certified Generative AI Professional</h3>
            <p>Oracle University · 2025–2027</p>
          </article>
        </div>
      </div>
    </section>
  );
}
