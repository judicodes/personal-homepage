import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Absolute URLs for canonical, Open Graph and JSON-LD tags.
  site: 'https://judithboehlert.com',
  vite: {
    plugins: [tailwindcss()],
  },
  experimental: {
    // Fonts are downloaded at build time, emitted into _astro/fonts and served
    // from our own origin — no runtime requests to fonts.googleapis.com or
    // fonts.gstatic.com. Astro also generates metric-matched fallbacks to keep
    // layout shift down while a face loads.
    fonts: [
      {
        provider: fontProviders.google(),
        name: 'Inter',
        cssVariable: '--font-inter',
        // 400 body, 500 for links and labels, 600 for headings. Inter is
        // the only web font besides the self-hosted Linea (global.css).
        weights: [400, 500, 600],
        styles: ['normal'],
        fallbacks: ['system-ui', '-apple-system', 'sans-serif'],
      },
    ],
  },
});
