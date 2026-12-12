import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleVideoRequest } from './api/_videoHandler.mjs';
import { handleEnquiryRequest } from './api/_enquiryHandler.mjs';

function localApiPlugin(): Plugin {
  const mountRoutes = (middlewares: {
    use: (path: string, handler: (req: any, res: any) => Promise<void>) => void;
  }) => {
    middlewares.use('/api/enquiry', async (req, res) => {
      await handleEnquiryRequest(req, res);
    });
    middlewares.use('/api/video', async (req, res) => {
      await handleVideoRequest(req, res);
    });
  };

  return {
    name: 'oxygen-local-api',
    configureServer(server) {
      mountRoutes(server.middlewares);
    },
    configurePreviewServer(server) {
      mountRoutes(server.middlewares);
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
