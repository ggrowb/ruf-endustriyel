/**
 * Safely prefixes internal paths and public asset paths with Astro's configured BASE_URL
 * so links work identically in local dev (`/`), GitHub Pages project subpath (`/ruf-endustriyel/`),
 * and custom domains (`/`).
 */
export function withBase(path: string): string {
  if (!path) return import.meta.env.BASE_URL;
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
