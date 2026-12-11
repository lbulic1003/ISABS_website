import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://isabs.hr',
  trailingSlash: 'always',
  build: { format: 'directory' }, // /page/index.html — works on plain Apache
});
