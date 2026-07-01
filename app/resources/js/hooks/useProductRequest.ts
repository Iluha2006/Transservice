import {usePage} from '@inertiajs/react';
import {useCallback} from 'react';
import {useAuthModal, useProductRequestModal} from '@/contexts/modal-context';

interface AuthUser {
    email?: string | null;
    phone?: string | null;
}

interface ProductRequestData {
    productName?: string;
    productArticle?: string;
    warehouse?: string | null;
    unitShortName?: string | null;
}

export function useProductRequest() {
    const authUser = (usePage().props.auth as { user?: AuthUser | null } | undefined)?.user;
    const authModal = useAuthModal();
    const productRequestModal = useProductRequestModal();

    const open = useCallback((data: ProductRequestData) => {
        if (!authUser) {
            authModal.open(true, true, (user?: AuthUser) => {
                productRequestModal.open({
                    ...data,
                    email: user?.email ?? null,
                    phone: user?.phone ?? null,
                });
            });

            return;
        }

        productRequestModal.open({
            ...data,
            email: authUser.email ?? null,
            phone: authUser.phone ?? null,
        });
    }, [authUser, authModal, productRequestModal]);

    return {open};
}
