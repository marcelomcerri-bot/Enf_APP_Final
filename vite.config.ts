import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5000,
    strictPort: true,
    allowedHosts: true,
    hmr: {
      host: '05b4b717-f08d-4a55-a68d-82b15bba83eb-00-we19gypkfb27.janeway.replit.dev',
      clientPort: 443,
      protocol: 'wss',
    },
    watch: {
      usePolling: true,
    },
  },
  build: {
    sourcemap: false,
  },
});
