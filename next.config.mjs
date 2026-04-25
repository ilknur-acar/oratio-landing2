import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    // Workspace root'u bu projeye sabitle
    root: __dirname,
  },
};

export default nextConfig;
