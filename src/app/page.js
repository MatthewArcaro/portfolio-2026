import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { links, tagline } from "@/data/profile";
import { getFeaturedProjects } from "@/data/projects";
import ProjectCard from "./components/ProjectCard";

export const metadata = {
  title: { absolute: "Matthew Arcaro | Security Engineer" },
  description: tagline,
  openGraph: { title: "Matthew Arcaro | Security Engineer", description: tagline, url: "/" },
};

const stats = [
  { value: "1st of 35", label: "teams, Amazon-sponsored CTF" },
  { value: "PyPI", label: "Packrat, published open-source CLI" },
  { value: "3.68", label: "GPA, B.S. CS & Cybersecurity, cum laude" },
  { value: "Altice USA", label: "Security assessments as an intern" },
];

const socialClass =
  "p-3 bg-[#1A1A1A] rounded-full text-zinc-400 hover:bg-[#2A2A2A] hover:text-[#00BFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF]";

export default function Home() {
  const featured = getFeaturedProjects().slice(0, 3);

  return (
    <div className="text-[#F0EEE9]">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1608452964553-9b4d97b2752f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="relative text-5xl sm:text-6xl lg:text-7xl font-bold max-w-4xl mx-auto tracking-tight leading-tight">
            <span className="absolute inset-0 blur-3xl bg-[#00BFFF]/5 animate-pulse -z-10" aria-hidden="true"></span>
            <span className="flex items-center justify-center">
              <span className="relative inline-block">
                <span className="terminal-text-container">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] via-[#F0EEE9] to-[#00BFFF] bg-[length:200%_auto] animate-shimmer">
                    Matthew
                  </span>
                  <span className="text-[#F0EEE9]"> Arcaro</span>
                </span>
                <span className="terminal-cursor" aria-hidden="true"></span>
              </span>
            </span>
          </h1>

          <p className="mt-6 font-mono text-sm sm:text-base text-[#F0EEE9]/70 max-w-2xl mx-auto">{tagline}</p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#00BFFF] text-[#0A0A0A] font-semibold rounded-lg hover:bg-[#00F5D4] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0EEE9]"
            >
              View My Work
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A1A1A] text-[#F0EEE9] rounded-lg border border-zinc-800 hover:bg-[#2A2A2A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF]"
            >
              Get in Touch
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 pt-10">
            <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={socialClass}>
              <Github className="w-6 h-6" aria-hidden="true" />
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={socialClass}>
              <Linkedin className="w-6 h-6" aria-hidden="true" />
            </a>
            <a href={`mailto:${links.email}`} aria-label="Email" className={socialClass}>
              <Mail className="w-6 h-6" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section aria-label="Highlights" className="py-16 bg-[#0A0A0A] border-t border-zinc-900">
        <ul className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s) => (
            <li key={s.value} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#00BFFF] mb-2">{s.value}</div>
              <div className="text-[#F0EEE9]/70">{s.label}</div>
            </li>
          ))}
        </ul>
      </section>

      {/* Featured */}
      <section className="py-16 bg-[#0A0A0A] border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="text-3xl font-bold text-white">Featured Work</h2>
            <Link href="/projects" className="text-sm text-[#00BFFF] hover:text-[#00F5D4] rounded focus-visible:outline-2 focus-visible:outline-[#00BFFF]">
              All projects →
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} compact />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
