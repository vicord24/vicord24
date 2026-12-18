import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vicord24.github.io',
  base: '/vicord24',
  trailingSlash: 'ignore',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
    },
  },
});
