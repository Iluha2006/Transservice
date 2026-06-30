import {useForm} from '@inertiajs/react';
import {useCallback} from 'react';
import {appRoutes} from '@/lib/app-routes';
import type {ReconciliationFormData} from '@/types/reconciliation';

interface UseReconciliationFormOptions {
    defaultEmail: string;
    defaultPhone: string | null;
}

function getDefaults(defaultEmail: string, defaultPhone: string | null) {
    return {
        date_from: '',
        date_to: '',
        email: defaultEmail,
        phone: defaultPhone ?? null,
    };
}

export function useReconciliationForm({defaultEmail, defaultPhone}: UseReconciliationFormOptions) {
    const form = useForm<ReconciliationFormData>(getDefaults(defaultEmail, defaultPhone));

    const resetForm = useCallback(() => {
        const d = getDefaults(defaultEmail, defaultPhone);
        form.setData(d);
    }, [defaultEmail, defaultPhone, form]);

    const handleSubmit = (e: React.FormEvent, onSuccess?: () => void) => {
        e.preventDefault();

        form.clearErrors();

        form.post(appRoutes.profileReconciliationSend.url(), {
            preserveScroll: true,
            onSuccess: () => {
                resetForm();
                onSuccess?.();
            },
        });
    };

    return {
        form,
        handleSubmit,
        resetForm,
    };
}