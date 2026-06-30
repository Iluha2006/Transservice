import {router} from '@inertiajs/react';
import {appRoutes} from '@/lib/app-routes';
import type {ProductFilters} from '@/types/filters';

export const productApi = {
    applyFilters: (filters: ProductFilters) => {
        router.cancelAll();
        router.get(
            appRoutes.productsFilter.url(),
            {...filters, page: 1},
            {
                preserveState: true,
                preserveScroll: false,
                replace: true
            }
        );
    },

    goToPage: (page: number, currentFilters: ProductFilters) => {
        router.cancelAll();
        router.get(
            appRoutes.productsFilter.url(),
            {...currentFilters, page},
            {
                preserveState: true,
                replace: true,
                preserveScroll: false,
            }
        );
    },

    resetFilters: () => {
        router.cancelAll();
        router.get(
            appRoutes.products.url(),
            {},
            {
                preserveState: false,
                preserveScroll: false,
                replace: true,
            }
        );
    },
};
