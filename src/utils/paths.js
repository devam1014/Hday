/**
 * Normalizes asset URLs to respect Vite's base path (e.g. /Hday/).
 * If the path is already prefixed or is an absolute/data/blob URL, it is returned untouched.
 */
export function withBase(path) {
  if (!path || typeof path !== 'string') return path;
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:') ||
    path.startsWith('blob:')
  ) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  if (path.startsWith(cleanBase)) return path;
  return `${cleanBase}${cleanPath}`;
}
