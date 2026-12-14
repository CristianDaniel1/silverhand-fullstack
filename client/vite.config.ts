import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react(),
    // React Compiler (stable Babel build): memoizes components and hooks automatically.
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
});
