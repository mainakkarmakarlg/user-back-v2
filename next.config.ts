import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Allow tunneled dev hosts (e.g. Cloudflare Quick Tunnels, which rotate
  // their subdomain on each run) to request Next.js dev-only resources.
  allowedDevOrigins: ["**.trycloudflare.com"],
};

export default nextConfig;
