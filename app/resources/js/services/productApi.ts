import {router} from '@inertiajs/react';
import type {ProductFilters} from '@/types/filters';

export const productApi = {


    applyFilters: (filters: ProductFilters) => {
        router.get(
            '/products/filter',
            {...filters, page: 1},
            {
                preserveState: true,
                preserveScroll: false,
                replace: true
            }
        );
    },


    goToPage: (page: number, currentFilters: ProductFilters) => {
        router.get(
            '/products/filter',
            {...currentFilters, page},
            {
                preserveState: true,
                replace: true,
                preserveScroll: false,
            }
        );
    },


    resetFilters: () => {
        router.get(
            '/products',
            {},
            {
                preserveState: false,
                preserveScroll: false,
                replace: true,
            }
        );
    },
};
