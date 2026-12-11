import { execFileSync } from "node:child_process";

// The first displayed update predates the automatic history-based calculation.
const initialUpdateDate = "2026-12-08";
let lastUpdateDate = initialUpdateDate;
try {
  const timestamp = execFileSync("git", ["log", "-1", "--format=%cI", "--", "src", "public", "next.config.mjs", "package.json", "package-lock.json", "tailwind.config.ts", "postcss.config.mjs"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  if (timestamp) {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(timestamp));
    const part = (type) => parts.find((entry) => entry.type === type)?.value;
    const date = `${part("year")}-${part("month")}-${part("day")}`;
    if (date > lastUpdateDate) lastUpdateDate = date;
  }
} catch {
  // Local builds without Git history retain the initial published date.
}

/** @type {import('next').NextConfig} */
const basePath = "";

const nextConfig = {
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  output: "export",
  basePath,
  assetPrefix: basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_LAST_UPDATE: lastUpdateDate.slice(2) },
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
