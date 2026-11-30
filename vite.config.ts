import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const layer = (name: string) => fileURLToPath(new URL(`./src/${name}`, import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@domain': layer('domain'),
      '@application': layer('application'),
      '@infrastructure': layer('infrastructure'),
      '@presentation': layer('presentation'),
      '@app': layer('app'),
    },
  },
});
