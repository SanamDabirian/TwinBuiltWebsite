export function isCurrentPath(pathname: string, href: string): boolean {
  // Home pages ("/" and "/fr/") only match exactly.
  if (href === "/" || href === "/fr/") {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(href);
}
