import {X} from 'lucide-react';
import {useCallback, useRef, useEffect} from 'react';
import {AuthModal} from '@/components/modal/auth-modal';
import {CallbackModal} from '@/components/modal/callback-modal';
import {ProductRequestModal} from '@/components/modal/product-request-modal';
import {RegisterModal} from '@/components/modal/register-modal';
import {useModal} from '@/contexts/modal-context';

export function ModalRenderer() {
    const {currentModal, closeModal, switchModal} = useModal();

    const handleClose = useCallback((result?: any) => {
        closeModal(result);
    }, [closeModal]);

    const handleSwitchToRegister = useCallback(() => {
        switchModal({type: 'register', data: {canLogin: true, canRegister: true}});
    }, [switchModal]);

    const handleSwitchToAuth = useCallback(() => {
        switchModal({type: 'auth', data: {canLogin: true, canRegister: true}});
    }, [switchModal]);

    if (!currentModal) {
        return null;
    }

    switch (currentModal.type) {
        case 'callback':
            return (
                <CallbackModal
                    title={currentModal.title}
                    data={currentModal.data}
                    isOpen={true}
                    onClose={handleClose}
                />
            );

        case 'auth':
            return (
                <AuthModal
                    title={currentModal.title}
                    data={{...currentModal.data, canLogin: true, canRegister: true}}
                    isOpen={true}
                    onClose={handleClose}
                    onSwitchToRegister={handleSwitchToRegister}
                />
            );

        case 'register':
            return (
                <RegisterModal
                    title={currentModal.title}
                    isOpen={true}
                    onClose={handleClose}
                    onSwitchToAuth={handleSwitchToAuth}
                />
            );

        case 'product_request':
            return (
                <ProductRequestModal
                    title={currentModal.title}
                    data={currentModal.data}
                    isOpen={true}
                    onClose={handleClose}
                />
            );

        case 'info':
            return (
                <InfoModalContent
                    title={currentModal.title}
                    message={currentModal.data?.message}
                    onClose={handleClose}
                />
            );

        default:
            return null;
    }
}

function InfoModalContent(
    {
        title = 'Информация',
        message = '',
        onClose,
    }: {
        title?: string;
        message?: string;
        onClose: () => void;
    }
) {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [onClose]);

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[300] p-4">
            <div
                ref={modalRef}
                className="bg-white rounded-xl shadow-ts-lg w-full max-w-md relative animate-in fade-in zoom-in duration-200"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 text-ts-text-secondary hover:text-ts-text-primary transition-colors"
                    aria-label="Закрыть"
                >
                    <X className="w-5 h-5"/>
                </button>

                <div className="p-6">
                    <h2 className="text-lg font-semibold text-ts-text-primary mb-2">{title}</h2>
                    <p className="text-sm text-ts-text-secondary">{message}</p>
                </div>
                <div className="px-6 pb-6">
                    <button
                        onClick={onClose}
                        className="w-full bg-ts-brand-blue text-white font-medium py-2.5 rounded-lg hover:bg-ts-brand-blue-hover transition-colors"
                    >
                        Хорошо
                    </button>
                </div>
            </div>
        </div>
    );
}
