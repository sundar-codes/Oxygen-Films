import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleVideoRequest } from './api/_videoHandler.mjs';

function localApiPlugin(): Plugin {
  return {
    name: 'oxygen-local-api',
    configureServer(server) {
      server.middlewares.use('/api/enquiry', async (req, res) => {
        const mod = await server.ssrLoadModule('/api/enquiry.ts');
        await mod.default(req, res);
      });
      server.middlewares.use('/api/video', async (req, res) => {
        await handleVideoRequest(req, res);
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/video', async (req, res) => {
        await handleVideoRequest(req, res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'framer-motion': ['framer-motion'],
          lucide: ['lucide-react'],
        },
      },
    },
  },
});
