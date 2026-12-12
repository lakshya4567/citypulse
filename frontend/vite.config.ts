import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // The repository is published as a GitHub Pages project site.
  base: '/citypulse/',
  plugins: [react(), tailwindcss()],
});