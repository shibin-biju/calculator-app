import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/calculator-app/',  // <-- name of your repo
  plugins: [react()],
});
