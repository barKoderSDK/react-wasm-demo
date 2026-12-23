// Vite in place of Create React App (deprecated since February 2025). The build keeps CRA's folder (build/), its
// relative base (the app works from any folder) and its development port (3000).
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'build' },
  server: { port: 3000 },
});
