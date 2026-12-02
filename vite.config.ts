import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function localApiPlugin(): Plugin {
  return {
    name: 'oxygen-local-api',
    configureServer(server) {
      server.middlewares.use('/api/enquiry', async (req, res) => {
        const mod = await server.ssrLoadModule('/api/enquiry.ts');
        await mod.default(req, res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
});
