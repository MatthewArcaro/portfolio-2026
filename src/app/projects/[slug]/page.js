import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getDetailProjects, getProjectBySlug } from "@/data/projects";
import { ProjectLinks } from "../../components/ProjectCard";

// Only slugs from generateStaticParams exist; anything else (including drafts) 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return getDetailProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Matthew Arcaro`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
    },
  };
}

function Section({ title, children }) {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold text-white mb-4">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="list-disc pl-5 space-y-2 text-[#F0EEE9]/80 leading-relaxed">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export default async function ProjectDetail({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const { detail } = project;
  const hasLinks = Object.values(project.links || {}).some(Boolean);

  return (
    <div className="pt-32 pb-20 bg-[#0A0A0A] min-h-screen text-[#F0EEE9]">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-[#F0EEE9]/70 hover:text-[#00BFFF] mb-8 rounded focus-visible:outline-2 focus-visible:outline-[#00BFFF]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All projects
        </Link>

        <header className="mb-12">
          <p className="font-mono text-sm text-[#00BFFF] mb-2">
            {[project.category, project.role, project.dates].filter(Boolean).join(" · ")}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">{project.title}</h1>
          <p className="text-lg text-[#F0EEE9]/70 leading-relaxed">{project.summary}</p>
          {project.tech?.length > 0 && (
            <ul className="flex flex-wrap gap-2 mt-6" aria-label="Technologies">
              {project.tech.map((t) => (
                <li key={t} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-md text-xs font-mono text-[#00BFFF]/90">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </header>

        {detail.problem && (
          <Section title="Problem">
            <p className="text-[#F0EEE9]/80 leading-relaxed">{detail.problem}</p>
          </Section>
        )}
        {detail.built?.length > 0 && (
          <Section title="What I built">
            <List items={detail.built} />
          </Section>
        )}
        {detail.architecture?.length > 0 && (
          <Section title="Architecture">
            <List items={detail.architecture} />
          </Section>
        )}
        {detail.security?.length > 0 && (
          <Section title="Security decisions">
            <List items={detail.security} />
          </Section>
        )}
        {hasLinks && (
          <Section title="Links">
            <ProjectLinks links={project.links} title={project.title} />
          </Section>
        )}
      </article>
    </div>
  );
}
