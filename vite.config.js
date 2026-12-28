import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' để web chạy được trên GitHub Pages lẫn tên miền riêng.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { rollupOptions: { input: ['index.html', 'planner.html'] } }
});
