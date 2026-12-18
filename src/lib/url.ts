/**
 * Prefix internal paths with Astro's configured `base` safely.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  if (!path || path === '/') {
    return `${base}/`;
  }
  if (/^(https?:|mailto:|tel:|#)/.test(path)) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function isActivePath(currentPath: string, targetPath: string): boolean {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const cleanCurrent = (currentPath.replace(base, '') || '/').replace(/\/+$/, '') || '/';
  const cleanTarget = targetPath.replace(/\/+$/, '') || '/';
  if (cleanTarget === '/') {
    return cleanCurrent === '/';
  }
  return cleanCurrent === cleanTarget || cleanCurrent.startsWith(`${cleanTarget}/`);
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  });
}

export function formatDateShort(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}
