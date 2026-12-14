export const BASE_PATH = (() => {
  const raw = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!raw || raw === "/") return "";
  const normalized = raw.startsWith("/") ? raw : `/${raw}`;
  return normalized.replace(/\/+$/, "");
})();

/**
 * Prefixes local public asset paths with the configured Next.js basePath
 * so images, icons, and downloadable files resolve properly on GitHub Pages
 * project sites (e.g. /repository-name/images/...) as well as root domains.
 */
export function withBasePath(assetPath: string): string {
  if (!assetPath) return assetPath;
  if (/^(https?:)?\/\//.test(assetPath) || assetPath.startsWith("data:")) {
    return assetPath;
  }
  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  if (BASE_PATH && normalized.startsWith(`${BASE_PATH}/`)) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}

export const FALLBACK_PROJECT_IMAGE = "/images/projects/fallback.webp";
