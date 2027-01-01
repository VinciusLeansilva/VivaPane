import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { seoPlugin } from './build/seoPlugin';

export default defineConfig({
  plugins: [react(), seoPlugin()],
});
