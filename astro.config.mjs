import { defineConfig } from 'astro/config';

// GitHub Pages 项目站点：https://anoryn.github.io/labs/
export default defineConfig({
  site: 'https://anoryn.github.io',
  base: '/labs',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});