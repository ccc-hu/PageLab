/**
 * 路径工具
 *
 * 在 GitHub Pages 上部署时，整个站点会挂在 /<repo> 子路径下
 * （比如 /PageLab/）。开发时是 /，生产时是 /<repo>/。
 * 所有站内链接和资源 URL 都要走 BASE_URL 拼装，否则部署后会 404。
 *
 * 用法：
 *   href={absPath('/about')}              → /PageLab/about
 *   href={datePath(date, slug)}           → /PageLab/2026/07/hello-pagelab
 *   href={assetPath('/favicon.svg')}      → /PageLab/favicon.svg
 */

/** 站点的 base path，永远以单个 / 结尾（不论是 / 还是 /PageLab/） */
const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');

/**
 * 站内绝对路径 → 带 base 前缀的 URL
 * @param path 必须以 / 开头（如 '/about'、'/2026/07/xxx'）
 */
export function absPath(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath.replace(/^\//, '')}`;
}

/**
 * 静态资源 URL（public 目录下的资源，比如 /favicon.svg）
 * @param path 必须以 / 开头
 */
export function assetPath(path: string): string {
  return absPath(path);
}

/**
 * /YYYY/MM/slug 形式的文章链接
 */
export function articlePath(date: Date, slug: string): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return absPath(`/${y}/${m}/${slug}`);
}
