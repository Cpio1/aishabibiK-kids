import type { NextConfig } from "next";

/**
 * Полностью статическая сборка (папка `out/`) для GitHub Pages.
 *
 * BASE_PATH — подпуть, по которому открывается сайт:
 *   • https://USERNAME.github.io/REPOSITORY/ → "/REPOSITORY";
 *   • собственный домен (https://example.kz)  → "" (пустая строка).
 * В GitHub Actions значение берётся из настроек Pages (actions/configure-pages),
 * поэтому после подключения своего домена пути пересчитываются автоматически.
 * Локально используется корень "".
 */
const normalizeBasePath = (value: string) => {
  const trimmed = value.trim().replace(/\/+$/, "");
  return trimmed && !trimmed.startsWith("/") ? `/${trimmed}` : trimmed;
};

function repoBasePath() {
  const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? "").split("/");
  if (!owner || !repo) return "";
  return repo.toLowerCase() === `${owner.toLowerCase()}.github.io` ? "" : `/${repo}`;
}

const basePath = normalizeBasePath(process.env.BASE_PATH ?? repoBasePath());
const owner = (process.env.GITHUB_REPOSITORY ?? "").split("/")[0];
const siteUrl = (
  process.env.SITE_URL ||
  (owner ? `https://${owner.toLowerCase()}.github.io${basePath}` : `http://localhost:3000${basePath}`)
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
  poweredByHeader: false,
  images: {
    // У статической сборки нет сервера оптимизации — файлы отдаются из public/ как есть
    unoptimized: true,
  },
};

export default nextConfig;
