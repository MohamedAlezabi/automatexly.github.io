import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
    // The site lives at mohamedalezabi.github.io/automatexly.github.io/.
    // Change this to '/' when a custom domain is connected.
    base: '/automatexly.github.io/',
    plugins: [
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
});
