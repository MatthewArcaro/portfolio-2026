/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  async redirects() {
    // /Cyber was merged into the Skills section of /about.
    return [
      { source: "/Cyber", destination: "/about#skills", permanent: true },
      { source: "/cyber", destination: "/about#skills", permanent: true },
    ];
  },
};

export default nextConfig;
