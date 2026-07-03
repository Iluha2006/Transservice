import { usePage } from '@inertiajs/react';
import { useCallback } from 'react';
import { useAuthModal, useInfoModal } from '@/contexts/modal-context';
import { cartApi } from '@/services/cartApi';

interface AuthUser {
    id: string;
    status: { value: string; label: string };
    counterparty_id: string | null;
}

export function useAddToCart() {
    const user = usePage<{ auth?: { user?: AuthUser | null } }>().props.auth?.user ?? null;
    const authModal = useAuthModal();
    const infoModal = useInfoModal();

    const addToCart = useCallback(async (
        offerId: string,
        quantity: number = 1,
        onAdded?: () => void,
        warehouseId?: string | null,
    ) => {
        if (!user) {
            authModal.open(true, true, async () => {
                const result = await cartApi.add(offerId, quantity, warehouseId);

                if (result.ok) {
                    onAdded?.();
                }
            });

            return;
        }

        if (user.status.value !== 'active') {
            infoModal.open(
                'Аккаунт не активирован',
                'Добавление в корзину доступно только после активации аккаунта. Обратитесь к менеджеру.',
            );

            return;
        }

        if (!user.counterparty_id) {
            infoModal.open(
                'Аккаунт не активирован',
                'Заказ можно оформить только после активации аккаунта и привязки контрагента.',
            );

            return;
        }

        const result = await cartApi.add(offerId, quantity, warehouseId);

        if (result.ok) {
            onAdded?.();
        } else if (result.error) {
            infoModal.open('Ошибка', result.error);
        }
    }, [user, authModal, infoModal]);

    return { addToCart };
}