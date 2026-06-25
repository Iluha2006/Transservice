import { usePage } from '@inertiajs/react';
import { useCallback } from 'react';
import { useAuthModal } from '@/contexts/modal-context';
import { cartApi } from '@/services/cartApi';

export function useAddToCart() {
    const { auth } = usePage<{ auth?: { user?: unknown } }>().props;
    const authModal = useAuthModal();

    const addToCart = useCallback((
        offerId: string,
        quantity: number = 1,
        onAdded?: () => void,
        warehouseId?: string | null,
    ) => {
        if (auth?.user) {
            cartApi.add(offerId, quantity, warehouseId);
            onAdded?.();
        } else {
            authModal.open(true, true, () => {
                cartApi.add(offerId, quantity, warehouseId);
            });
        }
    }, [auth?.user, authModal]);

    return { addToCart };
}
