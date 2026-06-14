import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import type { ComponentType } from "react";

import { ClientProviders } from '@/components/client-providers';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob('./pages/**/*.tsx')
        ) as unknown as Promise<ComponentType>,
    strictMode: true,
    withApp(app) {
        return (
            <ClientProviders>{app}</ClientProviders>
        );
    },
    progress: {
        color: '#4B5563',
    },
});
