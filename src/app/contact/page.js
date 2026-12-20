import { Mail, Linkedin, Github, ExternalLink, FileText } from "lucide-react";
import { links } from "@/data/profile";

const description = "Contact Matthew Arcaro by email, LinkedIn, or GitHub.";

export const metadata = {
  title: "Contact",
  description,
  openGraph: { title: "Contact | Matthew Arcaro", description, url: "/contact" },
};

export default function Contact() {
  const contactLinks = [
    { name: "Email", icon: Mail, href: `mailto:${links.email}`, description: links.email },
    { name: "LinkedIn", icon: Linkedin, href: links.linkedin, description: "Professional profile", external: true },
    { name: "GitHub", icon: Github, href: links.github, description: "Source code and open-source work", external: true },
    links.resume && { name: "Resume", icon: FileText, href: links.resume, description: "PDF", external: true },
  ].filter(Boolean);

  return (
    <div className="bg-[#0A0A0A] min-h-screen text-[#F0EEE9]">
      <div className="max-w-2xl mx-auto px-4 pt-36 pb-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#00BFFF] to-[#00F5D4]">
            Connect
          </h1>
          <p className="text-zinc-400 font-mono text-sm tracking-widest uppercase">Establishing a secure connection...</p>
        </div>

        <ul className="grid grid-cols-1 gap-6">
          {contactLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center justify-between gap-4 p-5 sm:p-8 bg-[#1A1A1A]/30 border border-zinc-800/50 rounded-3xl transition-all duration-500 hover:border-[#00BFFF]/50 hover:bg-zinc-900/40 hover:text-[#00BFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF]"
              >
                <div className="flex items-center gap-4 sm:gap-8 min-w-0">
                  <div className="p-3 sm:p-4 bg-zinc-900 border border-zinc-800 rounded-2xl group-hover:scale-110 group-hover:bg-zinc-800 transition-all duration-500">
                    <link.icon className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 group-hover:text-white transition-colors">{link.name}</h2>
                    <p className="text-sm text-zinc-400 mt-1 break-all">{link.description}</p>
                  </div>
                </div>
                {link.external && (
                  <ExternalLink className="w-5 h-5 shrink-0 text-white opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
