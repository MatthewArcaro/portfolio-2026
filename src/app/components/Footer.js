import { Github, Linkedin, Mail, FileText } from "lucide-react";
import { links } from "@/data/profile";

export default function Footer() {
  const items = [
    { href: links.github, label: "GitHub", icon: Github, external: true },
    { href: links.linkedin, label: "LinkedIn", icon: Linkedin, external: true },
    { href: `mailto:${links.email}`, label: "Email", icon: Mail },
    links.resume && { href: links.resume, label: "Resume", icon: FileText, external: true },
  ].filter(Boolean);

  return (
    <footer className="border-t border-zinc-900 bg-[#0A0A0A] text-[#F0EEE9]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm font-mono">© {new Date().getFullYear()} Matthew Arcaro</p>
        <ul className="flex items-center gap-4">
          {items.map(({ href, label, icon: Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center gap-2 text-sm rounded p-1 hover:text-[#00BFFF] transition-colors focus-visible:outline-2 focus-visible:outline-[#00BFFF]"
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
