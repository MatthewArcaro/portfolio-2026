import { GraduationCap, Briefcase, Wrench, Trophy, Languages } from "lucide-react";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import { education, experience, skills } from "@/data/profile";

const description =
  "Experience, education, and security skills of Matthew Arcaro: Altice USA security assessments, Hofstra CS & Cybersecurity, and incoming Georgia Tech M.S. in Cybersecurity.";

export const metadata = {
  title: "About",
  description,
  openGraph: { title: "About | Matthew Arcaro", description, url: "/about" },
};

function SectionTitle({ id, icon: Icon, children }) {
  return (
    <h2 id={id} className="flex items-center gap-3 text-2xl lg:text-3xl font-bold text-white mb-6 scroll-mt-24">
      <Icon className="w-6 h-6 text-[#00BFFF]" aria-hidden="true" />
      {children}
    </h2>
  );
}

export default function About() {
  return (
    <div className="pt-32 pb-20 bg-[#0A0A0A] min-h-screen text-[#F0EEE9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader title="About" />

        {/* Intro */}
        <section className="mb-16 space-y-4 max-w-4xl">
          <p className="text-[#F0EEE9]/80 leading-relaxed text-base lg:text-lg">
            II&apos;m a Computer Science and Cybersecurity graduate of Hofstra University (cum laude) startingapos;m completing a B.S. in Computer Science and a B.S. in Cybersecurity at Hofstra University (cum laude, December 2026) and starting an M.S. in
            Cybersecurity at Georgia Tech in January 2027. I like building systems as much as breaking them: from
            security assessments at Altice USA to an AI-agent policy layer, a packet analyzer on PyPI, and an SSH honeypot.
          </p>
          <p className="text-[#F0EEE9]/70 leading-relaxed">
            I also co-founded Dump Happens, a local service business, and built its website.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg">
            <Languages className="w-5 h-5 text-[#00BFFF]" aria-hidden="true" />
            <span className="text-sm">Bilingual (English/Spanish)</span>
          </div>
        </section>

        {/* Experience */}
        <section aria-labelledby="experience" className="mb-16">
          <SectionTitle id="experience" icon={Briefcase}>Experience</SectionTitle>
          <ol className="space-y-6">
            {experience.map((job) => (
              <li key={job.org} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 lg:p-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                  <h3 className="text-lg font-semibold text-white">
                    {job.title} <span className="text-[#00BFFF]">· {job.org}</span>
                  </h3>
                  <p className="text-sm font-mono text-zinc-400">{job.dates}</p>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-sm text-[#F0EEE9]/70 leading-relaxed">
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* Education + Achievement */}
        <section aria-labelledby="education" className="mb-16">
          <SectionTitle id="education" icon={GraduationCap}>Education</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((ed) => (
              <div key={ed.school} className="bg-[#1A1A1A]/40 border border-zinc-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white">{ed.degree}</h3>
                <p className="text-[#00BFFF] font-medium">{ed.school}</p>
                <p className="text-sm font-mono text-zinc-400 mt-1">{ed.dates}</p>
                {ed.notes.length > 0 && <p className="text-sm text-[#F0EEE9]/70 mt-3">{ed.notes.join(" · ")}</p>}
              </div>
            ))}
          </div>
          <div className="mt-6 bg-[#1A1A1A]/40 border border-[#00F5D4]/40 rounded-xl p-6 flex items-start gap-4">
            <Trophy className="w-6 h-6 text-[#00F5D4] shrink-0" aria-hidden="true" />
            <div>
              <h3 className="text-lg font-semibold text-white">1st of 35 teams, Amazon-sponsored CTF</h3>
              <p className="text-sm text-[#F0EEE9]/70 mt-1">
                Oct 2026 · Reverse engineering, binary exploitation, and web security using Ghidra, GDB, and Burp Suite.
              </p>
            </div>
          </div>
        </section>

        {/* Skills (merged from former /Cyber page) */}
        <section aria-labelledby="skills">
          <SectionTitle id="skills" icon={Wrench}>Skills</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((group) => (
              <div key={group.title} className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-5">
                <h3 className="text-sm font-mono text-[#00F5D4] uppercase tracking-wider mb-3">{group.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-md text-xs font-mono text-[#F0EEE9]/80">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-zinc-400">
            See these skills applied in my{" "}
            <Link href="/projects" className="text-[#00BFFF] hover:text-[#00F5D4] underline underline-offset-4 rounded focus-visible:outline-2 focus-visible:outline-[#00BFFF]">
              projects
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
