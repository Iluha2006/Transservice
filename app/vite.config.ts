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
                'resources/js/pages/home.tsx',
                'resources/js/pages/search.tsx',
                'resources/js/pages/profile/Index.tsx',
                'resources/js/pages/profile/Orders.tsx',
                'resources/js/pages/profile/OrderDetail.tsx',
                'resources/js/pages/product-detail.tsx',
                'resources/js/pages/Products/Index.tsx',
                'resources/js/pages/Cart/ProductCart.tsx',
                'resources/js/pages/Checkout/Index.tsx',
                'resources/js/pages/Checkout/Success.tsx',
                'resources/js/pages/contacts.tsx',
                'resources/js/pages/about.tsx',
                'resources/js/pages/for-fleets.tsx',
                'resources/js/pages/for-suppliers.tsx',
                'resources/js/pages/for-buyers.tsx',
                'resources/js/pages/payment-delivery.tsx',
                'resources/js/pages/warranty-returns.tsx',
                'resources/js/pages/legal/politics.tsx',
                'resources/js/pages/legal/document-layout.tsx',
                'resources/js/pages/errors/Error.tsx',
                'resources/js/pages/Auth/SetupPassword.tsx',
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
