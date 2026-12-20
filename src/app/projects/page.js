import PageHeader from "../components/PageHeader";
import ProjectCard from "../components/ProjectCard";
import ProjectFilter from "./ProjectFilter";
import { CATEGORIES, getFeaturedProjects, getPublishedProjects } from "@/data/projects";

const description =
  "Security engineering, research, full-stack, and hardware projects by Matthew Arcaro, including Z-Gateway, Packrat, and an SSH honeypot.";

export const metadata = {
  title: "Projects",
  description,
  openGraph: { title: "Projects | Matthew Arcaro", description, url: "/projects" },
};

export default function Projects() {
  const featured = getFeaturedProjects();
  const others = getPublishedProjects().filter((p) => !p.featured);

  return (
    <div className="pt-32 pb-20 bg-[#0A0A0A] min-h-screen text-[#F0EEE9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader title="Projects" subtitle="Security engineering, research, and the software I've built along the way." />

        <section aria-labelledby="featured-heading" className="mb-20">
          <h2 id="featured-heading" className="text-3xl font-bold text-white mb-8">Featured</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>

        <section aria-labelledby="more-heading">
          <h2 id="more-heading" className="text-3xl font-bold text-white mb-6">More Projects</h2>
          <ProjectFilter projects={others} categories={CATEGORIES} />
        </section>
      </div>
    </div>
  );
}
