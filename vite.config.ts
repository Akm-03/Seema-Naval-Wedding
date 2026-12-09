import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves from /<repo-name>/ – the deploy workflow sets VITE_BASE for that.
  base: process.env.VITE_BASE || '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      // Makes og:url / og:image absolute at build time (WhatsApp & other crawlers need that).
      name: 'inject-site-url',
      transformIndexHtml(html: string) {
        return html.replaceAll('%SITE_URL%', process.env.VITE_SITE_URL || '/');
      },
    },
  ],
});
