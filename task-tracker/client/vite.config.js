import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Forwards any frontend request starting with /api to the Express server.
    // This avoids CORS issues in dev and keeps API calls clean (e.g. fetch('/api/tasks')).
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
