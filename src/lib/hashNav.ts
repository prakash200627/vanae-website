/**
 * Homepage keeps hash hrefs (#overview).
 * Other marketing pages resolve the same items to /#overview so visitors
 * return to the full single-page experience.
 */
export function resolveHashHref(href: string, pathname: string): string {
  if (!href.startsWith("#")) return href;
  if (pathname === "/") return href;
  return `/${href}`;
}

export function isHomePath(pathname: string): boolean {
  return pathname === "/";
}
