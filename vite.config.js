import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    open: false,
    // Security headers for development server
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    }
  },
  build: {
    // Security: Disable source maps in production
    sourcemap: false,
    // Minify for obfuscation
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.logs in production
        drop_debugger: true
      }
    },
    // Chunk size warnings
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Mangling for additional obfuscation
        manualChunks: {
          'vendor': ['react', 'react-dom'],
          'security': ['./utils/security.js', './utils/apiClient.js']
        }
      }
    }
  },
  // Environment variables prefix (only VITE_ prefixed vars are exposed)
  envPrefix: 'VITE_'
});
