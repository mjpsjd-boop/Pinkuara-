import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import dotenv from 'dotenv';

// Load environmental variables from .env if present
dotenv.config();

console.log('--- DEBUG PASSCODE ENVIRONMENT VARIABLES ---');
console.log('process.env.VITE_ADMIN_PASSCODE:', process.env.VITE_ADMIN_PASSCODE ? `${process.env.VITE_ADMIN_PASSCODE.slice(0, 2)}...${process.env.VITE_ADMIN_PASSCODE.slice(-2)} (len: ${process.env.VITE_ADMIN_PASSCODE.length})` : 'undefined');
console.log('process.env.ADMIN_PASSCODE:', process.env.ADMIN_PASSCODE ? `${process.env.ADMIN_PASSCODE.slice(0, 2)}...${process.env.ADMIN_PASSCODE.slice(-2)} (len: ${process.env.ADMIN_PASSCODE.length})` : 'undefined');
console.log('process.env.VITE_ALT_ADMIN_PASSCODE:', process.env.VITE_ALT_ADMIN_PASSCODE ? `${process.env.VITE_ALT_ADMIN_PASSCODE.slice(0, 2)}...${process.env.VITE_ALT_ADMIN_PASSCODE.slice(-2)} (len: ${process.env.VITE_ALT_ADMIN_PASSCODE.length})` : 'undefined');
console.log('process.env.ALT_ADMIN_PASSCODE:', process.env.ALT_ADMIN_PASSCODE ? `${process.env.ALT_ADMIN_PASSCODE.slice(0, 2)}...${process.env.ALT_ADMIN_PASSCODE.slice(-2)} (len: ${process.env.ALT_ADMIN_PASSCODE.length})` : 'undefined');
console.log('--------------------------------------------');

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    define: {
      'process.env.VITE_ADMIN_PASSCODE': JSON.stringify(process.env.VITE_ADMIN_PASSCODE || process.env.ADMIN_PASSCODE || 'pinkaura2026'),
      'process.env.ADMIN_PASSCODE': JSON.stringify(process.env.VITE_ADMIN_PASSCODE || process.env.ADMIN_PASSCODE || 'pinkaura2026'),
      'process.env.VITE_ALT_ADMIN_PASSCODE': JSON.stringify(process.env.VITE_ALT_ADMIN_PASSCODE || process.env.ALT_ADMIN_PASSCODE || 'pinkaura_owner'),
      'process.env.ALT_ADMIN_PASSCODE': JSON.stringify(process.env.VITE_ALT_ADMIN_PASSCODE || process.env.ALT_ADMIN_PASSCODE || 'pinkaura_owner'),
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
