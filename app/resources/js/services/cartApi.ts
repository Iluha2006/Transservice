import { router } from '@inertiajs/react';

export const cartApi = {
    add(offerId: string, quantity: number) {
        router.post('/cart/add', { offer_id: offerId, quantity }, {
            preserveState: true,
            preserveScroll: true,
            only: ['cartCount']
        });
    },

    update(cartItemId: number, quantity: number) {
        router.patch(`/cart/${cartItemId}`, { quantity }, {
            preserveState: true,
            preserveScroll: true,
        });
    },

    remove(cartItemId: number) {
        router.delete(`/cart/${cartItemId}`, {
            preserveState: true,
            preserveScroll: true,
            only: ['cart', 'cartCount'],
        });
    },

    clear() {
        router.post('/cart/clear', {}, {
            preserveState: true,
            preserveScroll: true,
        });
    },
};
