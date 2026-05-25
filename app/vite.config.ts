import inertia from '@inertiajs/vite';
import {wayfinder} from '@laravel/vite-plugin-wayfinder';
// @ts-ignore
import tailwindcss from '@tailwindcss/vite';
// @ts-ignore
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
// @ts-ignore
import {bunny} from 'laravel-vite-plugin/fonts';
// @ts-ignore
import {defineConfig} from 'vite';

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/css/app.css',
                'resources/js/app.tsx',
                'resources/js/pages/welcome.tsx',
                'resources/js/pages/dashboard.tsx',
                'resources/js/pages/auth/confirm-password.tsx',
                'resources/js/pages/auth/forgot-password.tsx',
                'resources/js/pages/auth/login.tsx',
                'resources/js/pages/auth/register.tsx',
                'resources/js/pages/auth/reset-password.tsx',
                'resources/js/pages/auth/verify-email.tsx',
                'resources/js/pages/settings/appearance.tsx',
                'resources/js/pages/settings/profile.tsx',
            ],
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
