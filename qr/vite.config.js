import { defineConfig } from 'vite';

export default defineConfig({
    base: '/qr/',
    build: {
        cssCodeSplit: false,
        rollupOptions: {
            input: 'index.html',
            output: {
                entryFileNames: '[name].js',
                chunkFileNames: 'chunks/[name].js',
                assetFileNames: (asset) => {
                    if (asset.name?.endsWith('.css')) {
                        return '[name][extname]';
                    }
                    return '[name][extname]';
                }
            }
        }
    }
});