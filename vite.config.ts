import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from "vite-tsconfig-paths";

// https://vite.dev/config/
export default defineConfig({
  build: {
    sourcemap: false, // Disable source maps completely in production
    minify: 'terser', // Use terser for better minification
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.log statements
        drop_debugger: true, // Remove debugger statements
        pure_funcs: ['console.log', 'console.info', 'console.debug'], // Remove specific console methods
        passes: 3, // Multiple passes for better compression
      },
      mangle: {
        properties: {
          regex: /^_/, // Mangle properties starting with underscore
        },
        toplevel: true, // Mangle top-level names
      },
      format: {
        comments: false, // Remove all comments
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendor code to make reverse engineering harder
          'vendor-react': ['react', 'react-dom'],
          'vendor-router': ['react-router-dom'],
          'vendor-ui': ['lucide-react', 'sonner'],
        },
        // Obfuscate chunk names
        chunkFileNames: (chunkInfo) => {
          const hash = Math.random().toString(36).substring(2, 8);
          return `assets/[name]-${hash}-[hash].js`;
        },
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
    // Additional security measures
    assetsInlineLimit: 0, // Don't inline assets to prevent easy extraction
  },
  server: {
    historyApiFallback: true,
  },
  preview: {
    historyApiFallback: true,
  },
  plugins: [
    react(),
    tsconfigPaths()
  ],
})