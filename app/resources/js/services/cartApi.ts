import { router } from '@inertiajs/react';
import { appRoutes } from '@/lib/app-routes';

function xsrfToken(): string {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]*)/);

    return match ? decodeURIComponent(match[1]) : '';
}

export const cartApi = {
    async add(offerId: string, quantity: number, warehouseId?: string | null): Promise<{ ok: boolean; error?: string }> {
        try {
            const response = await fetch(appRoutes.cart.add.url(), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-XSRF-TOKEN': xsrfToken(),
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    offer_id: offerId,
                    quantity,
                    warehouse_id: warehouseId ?? null,
                }),
            });

            if (!response.ok) {
                const body = await response.json().catch(() => ({}));

                return { ok: false, error: body?.error?.message || 'Ошибка при добавлении в корзину' };
            }

            router.reload({ only: ['cartCount'] });

            return { ok: true };
        } catch {
            return { ok: false, error: 'Ошибка сети при добавлении в корзину' };
        }
    },

    update(cartItemId: number, quantity: number): Promise<void> {
        return new Promise((resolve) => {
            router.patch(appRoutes.cart.update.url({ cartItem: cartItemId }), { quantity }, {
                preserveState: true,
                preserveScroll: true,
                onFinish: () => resolve(),
            });
        });
    },

    remove(cartItemId: number) {
        router.delete(appRoutes.cart.remove.url({ cartItem: cartItemId }), {
            preserveState: true,
            preserveScroll: true,
        });
    },

    clear() {
        router.post(appRoutes.cart.clear.url(), {}, {
            preserveState: true,
            preserveScroll: true,
        });
    },
};
