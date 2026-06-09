import { createInertiaApp } from '@inertiajs/react';
import {resolvePageComponent} from "laravel-vite-plugin/inertia-helpers";
import type {ComponentType} from "react";
import { ClientProviders } from '@/components/client-providers';

createInertiaApp({
    title: (title) => title,
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob('./pages/**/*.tsx')
        ) as unknown as Promise<ComponentType>,
    strictMode: true,
    withApp(app) {
        return <ClientProviders>{app}</ClientProviders>;
    },
    progress: {
        color: '#4B5563',
    },
});
