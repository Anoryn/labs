/** 站点部署在子路径下（GitHub Pages 项目站点），所有站内链接统一走这里 */
export const base = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function url(path = ''): string {
  return `${base}${path.replace(/^\//, '')}`;
}