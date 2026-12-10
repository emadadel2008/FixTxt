/** @type {import('next').NextConfig} */
const isGitHubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig = {
  reactStrictMode: true,
  ...(process.env.NEXT_OUTPUT === "export" || isGitHubActions
    ? { output: "export" }
    : {}),
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  ...(isGitHubActions && {
    basePath: "/FixTxt",
    assetPrefix: "/FixTxt/",
  }),
};

module.exports = nextConfig;
