import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import type { ComponentType } from "react";

import { ClientProviders } from '@/components/client-providers';

const appName = ((): string => {
    try {
        const el = document.getElementById('app');

        if (!el) {
            return 'App';
        }

        const data = el.getAttribute('data-page');

        if (!data) {
            return 'App';
        }

        const page = JSON.parse(data);

        return (page.props?.name as string) || 'App';
    } catch {
        return 'App';
    }
})();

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
        color: '#1A4F7E',
    },
});
