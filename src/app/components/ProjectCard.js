import Link from "next/link";
import { ExternalLink, Github, Package, Trophy, Shield, FlaskConical, Code2, Cpu, ArrowRight } from "lucide-react";

const CATEGORY_ICON = {
  Security: Shield,
  Research: FlaskConical,
  "Full-Stack": Code2,
  "Hardware/IoT": Cpu,
};

const LINK_META = {
  github: { label: "Source", icon: Github },
  pypi: { label: "PyPI", icon: Package },
  live: { label: "Live site", icon: ExternalLink },
};

export function ProjectLinks({ links, title }) {
  const entries = Object.entries(links || {}).filter(([, url]) => url);
  if (!entries.length) return null;
  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
      {entries.map(([key, url]) => {
        const meta = LINK_META[key] || { label: key, icon: ExternalLink };
        const Icon = meta.icon;
        return (
          <li key={key}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title}: ${meta.label} (opens in new tab)`}
              className="flex items-center gap-2 text-sm hover:text-[#00F5D4] transition-colors rounded focus-visible:outline-2 focus-visible:outline-[#00BFFF]"
            >
              <Icon className="w-4 h-4" aria-hidden="true" /> {meta.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default function ProjectCard({ project, compact = false }) {
  const isAchievement = project.kind === "achievement";
  const Icon = isAchievement ? Trophy : CATEGORY_ICON[project.category] || Code2;
  const hasPage = project.featured && project.detail;

  return (
    <article
      className={`group flex flex-col bg-[#1A1A1A]/40 border rounded-xl overflow-hidden transition-colors duration-300 ${
        isAchievement ? "border-[#00F5D4]/40 hover:border-[#00F5D4]" : "border-zinc-800 hover:border-[#00BFFF]/50"
      }`}
    >
      {!compact && project.image && (
        <div className={`relative h-48 overflow-hidden flex items-center justify-center ${project.isLogo ? "bg-zinc-900/50 p-10" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.imageAlt || ""}
            loading="lazy"
            className={
              project.isLogo
                ? "max-h-full w-auto object-contain"
                : "w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity"
            }
          />
          {!project.isLogo && <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent" aria-hidden="true"></div>}
        </div>
      )}

      <div className="flex flex-col flex-1 p-6 sm:p-8">
        <div className="flex items-start gap-3 mb-3">
          <div className={`p-2 rounded-lg shrink-0 ${isAchievement ? "bg-[#00F5D4]/10" : "bg-[#00BFFF]/10"}`}>
            <Icon className={`w-6 h-6 ${isAchievement ? "text-[#00F5D4]" : "text-[#00BFFF]"}`} aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold text-white">{project.title}</h3>
            <p className="text-xs font-mono text-zinc-400 mt-1">
              {[isAchievement ? "Achievement" : project.category, project.role, project.dates].filter(Boolean).join(" · ")}
            </p>
          </div>
        </div>

        <p className="text-[#F0EEE9]/70 mb-5 leading-relaxed">{project.summary}</p>

        {!compact && project.highlights?.length > 0 && (
          <ul className="list-disc pl-5 space-y-1 mb-5 text-sm text-[#F0EEE9]/70">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}

        {project.tech?.length > 0 && (
          <ul className="flex flex-wrap gap-2 mb-6" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-md text-xs font-mono text-[#00BFFF]/90">
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-5 border-t border-zinc-800/50">
          {hasPage && (
            <Link
              href={`/projects/${project.slug}`}
              className="flex items-center gap-2 text-sm font-semibold text-[#00BFFF] hover:text-[#00F5D4] rounded focus-visible:outline-2 focus-visible:outline-[#00BFFF]"
            >
              Case study <ArrowRight className="w-4 h-4" aria-hidden="true" />
              <span className="sr-only">: {project.title}</span>
            </Link>
          )}
          <ProjectLinks links={project.links} title={project.title} />
          {!hasPage && !Object.values(project.links || {}).some(Boolean) && (
            <span className="text-xs font-mono text-zinc-500">{project.status}</span>
          )}
        </div>
      </div>
    </article>
  );
}
