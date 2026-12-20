// Single source of truth for every project card and detail page.
// Only projects with `published: true` are rendered, listed, or routable.
// Fields: slug, title, role, category, summary, highlights[], tech[], dates,
// status, links{}, image, featured, kind ("project" | "achievement"),
// detail{ problem, built[], architecture[], security[] } (featured pages only).

export const CATEGORIES = ["Security", "Research", "Full-Stack", "Hardware/IoT"];

const projects = [
  // ---------- Featured (in display order) ----------
  {
    slug: "z-gateway",
    title: "Z-Gateway",
    role: "Co-Founder & CTO",
    category: "Security",
    summary:
      "Runtime policy and audit layer for AI agents using the Model Context Protocol (MCP). Authorizes agent tool requests and enforces access policies in real time.",
    highlights: [
      "Deny-by-default policy engine that authorizes each agent tool request",
      "Credential issuance and audit logging for agent activity",
      "GitHub App OAuth and MCP onboarding flows",
      "Postgres write tools gated by a SQL safety classifier",
    ],
    tech: ["Next.js", "Prisma", "Neon/PostgreSQL", "MCP", "OAuth"],
    dates: "Apr 2026 – Present",
    status: "In development",
    links: {},
    image: null,
    featured: true,
    published: true,
    kind: "project",
    detail: {
      problem:
        "AI agents that call tools through MCP can act on real systems, so every tool request needs to be authorized, scoped, and recorded as it happens.",
      built: [
        "Built with a co-founder; as CTO I lead the technical work.",
        "A runtime layer that sits between AI agents and their MCP tools and authorizes each request in real time.",
        "Credential issuance, audit logging, GitHub App OAuth, and MCP onboarding.",
        "Postgres write tools protected by a SQL safety classifier.",
      ],
      architecture: [
        "Next.js application with Prisma over Neon (serverless PostgreSQL).",
        "Agent tool requests pass through the policy engine before reaching the target tool.",
      ],
      security: [
        "Deny-by-default: a request is rejected unless a policy explicitly allows it.",
        "Audit logging of agent tool requests.",
        "OAuth via a GitHub App instead of shared long-lived tokens.",
        "SQL statements classified for safety before Postgres write tools execute them.",
      ],
    },
  },
  {
    slug: "sentry",
    title: "Sentry: DDoS Detection & Network Security Platform",
    role: "Undergraduate Researcher, Hofstra Senior Design",
    category: "Research",
    summary:
      "Team senior-design platform that separates live request forwarding from background threat analysis to detect SYN floods and connection exhaustion. My focus was networking and detection.",
    highlights: [
      "Async pipeline: NGINX reverse proxy forwards traffic while analysis runs in the background",
      "SYN flood and connection-exhaustion detection from connection and per-source request patterns",
      "Registration workflow for onboarding external apps behind the proxy",
    ],
    tech: ["NGINX", "Reverse Proxy", "Network Security"],
    dates: "2026",
    status: "Senior design project",
    links: {},
    image: null,
    featured: true,
    published: true,
    kind: "project",
    detail: {
      problem:
        "Detecting denial-of-service attacks should not slow down legitimate traffic, so detection has to run without blocking the request path.",
      built: [
        "Team project; my focus was the networking and detection components.",
        "Detection for SYN floods and connection exhaustion based on connection and per-source request patterns.",
        "A registration workflow that onboards external applications behind the proxy.",
      ],
      architecture: [
        "An NGINX reverse proxy handles live request forwarding.",
        "Threat analysis runs asynchronously in a separate background pipeline.",
      ],
      security: [
        "Separating forwarding from analysis keeps detection work off the request path.",
      ],
    },
  },
  {
    slug: "packrat",
    title: "Packrat",
    role: "Creator",
    category: "Security",
    summary:
      "Open-source packet analyzer CLI on PyPI: a human-readable alternative to TShark that turns .pcap files into protocol breakdowns, IP conversations, and threat detections.",
    highlights: [
      "Published on PyPI as packrat-cli",
      "Protocol breakdowns and IP conversations with hostname resolution",
      "Five threat detection rules: SYN flood, ICMP flood, UDP flood, port scan, ARP scan",
      "Layered architecture separating core API, CLI, and detection",
      "Export to JSON, HTML, or TXT",
    ],
    tech: ["Python", "Scapy", "Rich"],
    dates: "Apr 2026 – Present",
    status: "Released (v1.1.0)",
    links: {
      github: "https://github.com/MatthewArcaro/Packrat",
      pypi: "https://pypi.org/project/packrat-cli/",
    },
    image: null,
    featured: true,
    published: true,
    kind: "project",
    detail: {
      problem:
        "TShark is powerful but flag-heavy. I wanted to run one command on a capture and immediately understand what is happening.",
      built: [
        "A CLI (`pip install packrat-cli`) that summarizes a .pcap with colorized output.",
        "Protocol breakdown for TCP, UDP, DNS, HTTP, HTTPS, SSH, FTP, SMTP, IMAP, and ARP.",
        "Top IP addresses with hostname resolution, DNS query analysis, and TLS handshake detection.",
        "Filtering by IP or protocol and export to JSON, HTML, or TXT.",
      ],
      architecture: [
        "Refactored in v1.1.0 into separate core API, CLI, and detection layers.",
        "Parsing with Scapy; terminal rendering with Rich.",
      ],
      security: [
        "Detection engine with five rules: SYN flood, ICMP flood, UDP flood, port scan, and ARP scan.",
        "Also flags DNS tunneling indicators and plaintext FTP.",
        "Reports HTTP at the packet level (no TCP reassembly); positioned as a triage tool, not a replacement for Wireshark.",
      ],
    },
  },
  {
    slug: "ssh-honeypot",
    title: "SSH Honeypot & Attack Analysis",
    role: "Creator",
    category: "Security",
    summary:
      "Cowrie SSH honeypot on a Raspberry Pi 5, isolated with nftables, with a Python pipeline for analyzing malicious login attempts.",
    highlights: [
      "Cowrie honeypot running on a Raspberry Pi 5",
      "Network isolation enforced with nftables",
      "Python analysis pipeline (pandas, matplotlib) for malicious login attempts",
    ],
    tech: ["Cowrie", "Raspberry Pi 5", "nftables", "Python", "pandas", "matplotlib"],
    dates: "Jun 2026 – Present",
    status: "Ongoing",
    links: {},
    image: null,
    featured: true,
    published: true,
    kind: "project",
    detail: {
      problem:
        "Observing real attacker behavior against SSH requires exposing a service safely, without putting anything else at risk.",
      built: [
        "A Cowrie SSH honeypot deployed on a Raspberry Pi 5.",
        "A Python pipeline using pandas and matplotlib to analyze and visualize malicious login attempts.",
      ],
      architecture: [
        "Honeypot host isolated from other systems with nftables rules.",
        "Collected logs feed an offline analysis pipeline.",
      ],
      security: [
        "Isolation via nftables limits what an attacker can reach from the honeypot.",
        "Cowrie emulates SSH rather than exposing a real shell.",
      ],
    },
  },
  {
    slug: "amazon-ctf",
    title: "Amazon-Sponsored CTF: 1st of 35 Teams",
    role: "Competitor",
    category: "Security",
    summary:
      "Placed 1st of 35 teams in an Amazon-sponsored Capture the Flag competition covering reverse engineering, binary exploitation, and web security.",
    highlights: [
      "1st place out of 35 teams",
      "Reverse engineering, binary exploitation, and web security challenges",
    ],
    tech: ["Ghidra", "GDB", "Burp Suite"],
    dates: "Oct 2026",
    status: "Achievement",
    links: {},
    image: null,
    featured: true,
    published: true,
    kind: "achievement",
    detail: null, // achievement: no detail page
  },

  // ---------- More security work ----------
  {
    slug: "pentest-lab-writeup",
    title: "Penetration Testing Lab Writeup",
    category: "Security",
    summary:
      "Full internal network penetration test of a Windows 10 VM in a VirtualBox lab, from reconnaissance to SYSTEM shell and persistence, documented as a report.",
    highlights: [
      "Reconnaissance with Netdiscover and Nmap",
      "Credential capture via LLMNR/NBT-NS poisoning with Responder",
      "NTLMv2 hash cracking with Hashcat",
      "SYSTEM shell over SMB with Impacket-psexec, then persistence",
    ],
    tech: ["Kali Linux", "Nmap", "Responder", "Hashcat", "Impacket"],
    dates: null,
    status: "Writeup",
    links: { github: "https://github.com/MatthewArcaro/Pentest-lab-Writeup" },
    image: null,
    featured: false,
    published: true,
    kind: "project",
  },
  {
    slug: "home-network-monitor",
    title: "Home Network Monitor",
    category: "Security",
    summary:
      "Custom intrusion-detection setup that captures network traffic and produces daily readable security summaries.",
    highlights: [
      "Traffic capture with TShark",
      "Bettercap caplets automate collection",
      "Daily human-readable summaries",
    ],
    tech: ["Kali Linux", "Bettercap", "TShark"],
    dates: null,
    status: "Personal project",
    links: { github: "https://github.com/MatthewArcaro/Home-network-monitor" },
    image: null,
    featured: false,
    published: true,
    kind: "project",
  },

  // ---------- Research drafts (hidden until approved) ----------
  {
    slug: "batched-vector-swap",
    title: "Batched Vector Swap Protocol Research",
    category: "Research",
    summary:
      "Rust/arkworks implementation of the update primitive, with prover scalability measurement, for Prof. Xiang Fu at Hofstra.",
    highlights: [],
    tech: ["Rust", "arkworks"],
    dates: null,
    status: "Draft",
    links: {},
    image: null,
    featured: false,
    published: false, // DRAFT: not listed, no route generated
    kind: "project",
  },

  // ---------- Full-stack & hardware ----------
  {
    slug: "captainease",
    title: "CaptainEase CRM",
    category: "Full-Stack",
    summary:
      "CRM for real estate agents to manage leads and client relationships.",
    highlights: [],
    tech: ["React", "Express", "MongoDB", "Auth0"],
    dates: null,
    status: "Live",
    links: { live: "https://captainease.com" },
    image: "/CaptainEasePreview.png",
    imageAlt: "CaptainEase CRM dashboard preview",
    isLogo: false,
    featured: false,
    published: true,
    kind: "project",
  },
  {
    slug: "dump-happens",
    title: "Dump Happens",
    role: "Co-Founder",
    category: "Full-Stack",
    summary:
      "Website for a service business I co-founded, covering customer intake and scheduling for junk removal, snow removal, and moving & storage.",
    highlights: [],
    tech: ["Next.js", "Node.js", "Tailwind CSS"],
    dates: null,
    status: "Live",
    links: { live: "https://dumphappens.com" },
    image: "/WhiteLogo.png",
    imageAlt: "Dump Happens logo",
    isLogo: true,
    featured: false,
    published: true,
    kind: "project",
  },
  {
    slug: "kims-sweets",
    title: "Kim's Sweets",
    category: "Full-Stack",
    summary:
      "Storefront for a local bakery with product management and a custom shopping cart.",
    highlights: [],
    tech: ["Next.js", "Node.js", "Tailwind CSS"],
    dates: null,
    status: "Live",
    links: { live: "https://kims-sweets.vercel.app" },
    image: "/KimsLogo.png",
    imageAlt: "Kim's Sweets logo",
    isLogo: true,
    featured: false,
    published: true,
    kind: "project",
  },
  {
    slug: "movie-meter",
    title: "Movie Meter",
    category: "Full-Stack",
    summary:
      "Cross-platform Flutter app to browse trending titles, keep a Watch Later queue, and sync favorites to a PostgreSQL database.",
    highlights: [],
    tech: ["Flutter", "Dart", "PostgreSQL", "REST API"],
    dates: null,
    status: "Personal project",
    links: { github: "https://github.com/MatthewArcaro/MovieMeter-app" },
    image: "/Movies.jpg",
    imageAlt: "Movie Meter app artwork",
    isLogo: false,
    featured: false,
    published: true,
    kind: "project",
  },
  {
    slug: "expoknowledge",
    title: "ExpoKnowledge",
    category: "Full-Stack",
    summary:
      "Event check-in page built for a client, letting hundreds of attendees check in and collecting the registration details the client needed.",
    highlights: [],
    tech: [],
    dates: null,
    status: "Client project",
    links: { github: "https://github.com/MatthewArcaro/ExpoKnowledge" },
    image: null,
    featured: false,
    published: true,
    kind: "project",
  },
  {
    slug: "robi",
    title: "ROBI: Raspberry Pi Robot",
    category: "Hardware/IoT",
    summary:
      "Raspberry Pi robot with custom sensor integration and navigation logic.",
    highlights: [],
    tech: ["Python", "Raspberry Pi"],
    dates: null,
    status: "Personal project",
    links: {},
    image: null, // TODO: real photo of ROBI
    featured: false,
    published: true,
    kind: "project",
  },
  {
    slug: "pi-home-automation",
    title: "Pi-Powered Home Automation",
    category: "Hardware/IoT",
    summary:
      "Raspberry Pi smart home controller on Home Assistant OS, automating TV control, PC Wake-on-LAN, and IoT lighting behind an OLED interface.",
    highlights: [],
    tech: ["Home Assistant", "Raspberry Pi", "Networking"],
    dates: null,
    status: "Personal project",
    links: {},
    image: "/HomeAssistantLogo.png",
    imageAlt: "Home Assistant logo",
    isLogo: true,
    featured: false,
    published: true,
    kind: "project",
  },
];

const published = projects.filter((p) => p.published === true);

export function getPublishedProjects() {
  return published;
}

export function getFeaturedProjects() {
  return published.filter((p) => p.featured);
}

// Projects that have a detail page: published, featured, with detail content.
export function getDetailProjects() {
  return published.filter((p) => p.featured && p.detail);
}

export function getProjectBySlug(slug) {
  return getDetailProjects().find((p) => p.slug === slug) ?? null;
}
