export type RouteParams = Record<string, string>;

export function getCurrentPath(): string {
  return window.location.pathname || '/';
}

export function navigate(to: string, replace = false): void {
  if (to.startsWith('http') || to.startsWith('tel:') || to.startsWith('mailto:')) {
    window.location.href = to;
    return;
  }
  if (replace) window.history.replaceState({}, '', to);
  else window.history.pushState({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function matchRoute(pattern: string, path: string): { path: string; params: RouteParams } | null {
  if (pattern === path) return { path, params: {} };
  const pp = pattern.split('/').filter(Boolean);
  const vp = path.split('/').filter(Boolean);
  if (pattern.includes(':') && pp.length === vp.length) {
    const params: RouteParams = {};
    for (let i = 0; i < pp.length; i++) {
      if (pp[i].startsWith(':')) params[pp[i].slice(1)] = decodeURIComponent(vp[i]);
      else if (pp[i] !== vp[i]) return null;
    }
    return { path, params };
  }
  return null;
}
