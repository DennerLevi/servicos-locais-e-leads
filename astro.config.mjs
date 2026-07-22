import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import { resolve } from 'path';

export default defineConfig({
  integrations: [tailwind(), react()],
  site: 'http://localhost:4321',
  output: 'static',
  build: {
    assets: '_assets',
  },
  vite: {
    resolve: {
      alias: {
        '@': resolve('./src'),
      },
    },
  },
});