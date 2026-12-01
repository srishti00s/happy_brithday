
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/happy_brithday/',
  plugins: [react()],
  server: {
    host: true
  }
});
