import inertia from '@inertiajs/vite';
import { wayfinder } from '@laravel/vite-plugin-wayfinder';
// @ts-ignore
import tailwindcss from '@tailwindcss/vite';
// @ts-ignore
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
// @ts-ignore
import { bunny } from 'laravel-vite-plugin/fonts';
// @ts-ignore
import { defineConfig } from 'vite';
// @ts-ignore
import fs from 'fs';
// @ts-ignore
import path from 'path';

// Scan pages directory for all page components
const pagesDir = path.resolve(__dirname, 'resources/js/pages');
const pageEntries: string[] = [];

function scanPages(dir: string) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
            scanPages(filePath);
        } else if (file.endsWith('.tsx')) {
            const relativePath = path.relative(path.resolve(__dirname, 'resources'), filePath);
            pageEntries.push(`resources/${relativePath}`);
        }
    }
}

scanPages(pagesDir);

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.tsx', ...pageEntries],
            ssr: 'resources/js/ssr.tsx',
            refresh: true,
            fonts: [
                bunny('Instrument Sans', {
                    weights: [400, 500, 600],
                }),
            ],
        }),
        inertia(),
        react({
            babel: {
                plugins: ['babel-plugin-react-compiler'],
            },
        }),
        tailwindcss(),
        wayfinder({
            formVariants: false,
            command: '',
        }),
    ],
    esbuild: {
        jsx: 'automatic',
    },
    server: {
        host: '0.0.0.0',
        port: 5173,
        strictPort: true,
        hmr: {
            host: 'localhost',
            port: 5173,
        },
        watch: {
            usePolling: true,
        },
    },
});
