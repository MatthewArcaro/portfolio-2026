export const links = {
  github: "https://github.com/MatthewArcaro",
  linkedin: "https://www.linkedin.com/in/matthew-arcaro-2bb371298/",
  email: "matthewarcaro@gmail.com",
  resume: null, // set to "/resume.pdf" once public/resume.pdf exists
};

export const tagline =
  "Security engineer building and breaking software, networks, and AI agent infrastructure.";

export const experience = [
  {
    org: "Apple",
    title: "Operations Specialist",
    dates: "Jun 2026 – Present",
    points: ["Inventory operations and device support."],
  },
  {
    org: "Altice USA",
    title: "Software Engineering Intern",
    dates: "Jan 2025 – Jul 2025",
    points: [
      "Performed security assessments of internal applications and network services using Burp Suite, Nmap, GoSec, and custom scripts.",
      "Provided remediation guidance to engineering teams.",
      "Built Go/gRPC services that automate payment label generation.",
    ],
  },
  {
    org: "Hofstra University",
    title: "Python Tutor",
    dates: "Sep 2025 – Dec 2025",
    points: ["Mentored 30+ students in Python."],
  },
];

export const education = [
  {
    school: "Georgia Institute of Technology",
    degree: "M.S. in Cybersecurity (Information Security), Online",
    dates: "Starting Jan 2027",
    notes: [],
  },
  {
    school: "Hofstra University",
    degree: "B.S. in Computer Science and B.S. in Cybersecurity",
    dates: "Dec 2026",
    notes: ["Cum laude", "GPA 3.68"],
  },
];

// Grouped skills, limited to what experience and projects on this site demonstrate.
export const skills = [
  {
    title: "Application Security",
    items: ["Burp Suite", "GoSec", "Security assessments", "Remediation guidance", "OWASP web vulnerabilities"],
  },
  {
    title: "Offensive Security",
    items: ["Nmap", "Responder", "Hashcat", "Impacket", "Metasploit", "Kali Linux"],
  },
  {
    title: "Reverse Engineering & Exploitation",
    items: ["Ghidra", "GDB", "pwntools", "Stack buffer overflows", "x86 assembly"],
  },
  {
    title: "Network Security & Detection",
    items: ["Wireshark", "TShark", "tcpdump", "Scapy", "NGINX", "nftables", "Cowrie"],
  },
  {
    title: "Languages",
    items: ["Python", "Go", "JavaScript", "SQL", "Dart"],
  },
  {
    title: "Platforms & Frameworks",
    items: ["Next.js", "React", "gRPC", "Prisma", "PostgreSQL", "MCP", "OAuth", "Raspberry Pi"],
  },
];
