import {createInertiaApp} from '@inertiajs/react';
import createServer from '@inertiajs/react/server';
import {resolvePageComponent} from 'laravel-vite-plugin/inertia-helpers';
import type {ComponentType} from 'react';
import ReactDOMServer from 'react-dom/server';

import { ClientProviders } from '@/components/client-providers';

createServer((page) => {
    const appName = (page.props?.name as string) || '';

    return createInertiaApp({
        page,
        render: ReactDOMServer.renderToString,
        title: (title) => (title ? title : appName),
        resolve: (name) =>
            resolvePageComponent(
                `./pages/${name}.tsx`,
                import.meta.glob('./pages/**/*.tsx'),
            ) as unknown as Promise<ComponentType>,
        setup: ({App, props}) => {
            return (
                <ClientProviders>
                    <App {...props} />
                </ClientProviders>
            );
        },
    });
});
