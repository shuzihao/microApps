import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import legacy from '@vitejs/plugin-legacy';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';
import fs from 'node:fs';

// https://vite.dev/config/
export default defineConfig({
  server: {
    open: false,
    port: 8001,
    https: {
      key: fs.readFileSync(fileURLToPath(new URL('./public/certs/server.key', import.meta.url))),
      cert: fs.readFileSync(fileURLToPath(new URL('./public/certs/server.crt', import.meta.url))),
    },
    proxy: {
      '/api': {
        target: 'https://beta.meet.jit.si/',
        changeOrigin: true,
        ws: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      '/conference': {
        target: 'conference.meet.jit.si',
        changeOrigin: true,
        ws: true,
        rewrite: (path) => path.replace(/^\/conference/, ''),
      },
      '/websocket': {
        target: 'wss://server.com/xmpp-websocket',
        changeOrigin: true,
        ws: true,
        rewrite: (path) => path.replace(/^\/websocket/, ''),
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      components: fileURLToPath(new URL('./src/components', import.meta.url)),
      assets: fileURLToPath(new URL('./src/assets', import.meta.url)),
      styles: fileURLToPath(new URL('./src/styles', import.meta.url)),
    },
  },
  plugins: [
    vue(),
    tailwindcss(),
    legacy({
      targets: ['defaults', 'not IE 11'],
    }),
  ],
  // 静态资源处理
  assetsInclude: ['**/*.jpg', '**/*.png', '**/*.svg', '**/*.gif'],
});
