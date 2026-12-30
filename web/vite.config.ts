import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { nodePolyfills } from 'vite-plugin-node-polyfills'
import path from 'path'

export default defineConfig({
  plugins: [
    nodePolyfills({
      include: ['buffer', 'process', 'global', 'util', 'stream', 'events', 'crypto'],
      globals: { Buffer: true, global: true, process: true },
    }),
    react(),
  ],
  resolve: {
    alias: {
      'vite-plugin-node-polyfills/shims/buffer': path.resolve(
        __dirname,
        'node_modules/vite-plugin-node-polyfills/shims/dist/index.js'
      ),
      'vite-plugin-node-polyfills/shims/global': path.resolve(
        __dirname,
        'node_modules/vite-plugin-node-polyfills/shims/dist/index.js'
      ),
      'vite-plugin-node-polyfills/shims/process': path.resolve(
        __dirname,
        'node_modules/vite-plugin-node-polyfills/shims/dist/index.js'
      ),
    },
  },
  server: {
    host: true,
    port: 5173,
  },
})
