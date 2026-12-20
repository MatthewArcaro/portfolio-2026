"use client";

import { useState } from "react";
import ProjectCard from "../components/ProjectCard";

export default function ProjectFilter({ projects, categories }) {
  const [active, setActive] = useState("All");
  const options = ["All", ...categories];
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2 mb-8">
        {options.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={`px-4 py-2 rounded-lg border text-sm font-mono transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF] ${
              active === c
                ? "bg-[#00BFFF] text-[#0A0A0A] border-[#00BFFF]"
                : "bg-zinc-900 text-[#F0EEE9]/80 border-zinc-800 hover:border-[#00BFFF]/50"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>
      {shown.length ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {shown.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      ) : (
        <p className="text-zinc-400 font-mono">No other projects in this category yet.</p>
      )}
    </div>
  );
}
