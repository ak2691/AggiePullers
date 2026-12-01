/**
 * Build an internal link that respects the deploy base path.
 * ALWAYS use this for internal links and /public assets:
 *   <a href={url('/join')}>   <img src={url('/images/team/shop.jpg')} />
 * Without it, links break when the site is served from /<repo-name>/ on GitHub Pages.
 */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}
