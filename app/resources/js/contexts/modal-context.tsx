import type {ReactNode} from 'react';
import {createContext, useContext, useState, useCallback} from 'react';
import type {CompanyData} from "@/types";

// Типы модальных окон
export type ModalType =
    | 'callback'          // Обратный звонок
    | 'auth'              // Авторизация
    | 'register'          // Регистрация
    | 'info'              // Информационное окно
    | 'product_request';  // Запрос на товар

// Конфигурация модального окна
export interface ModalConfig {
    type: ModalType;
    title?: string;
    data?: any;
    onSuccess?: (result?: any) => void;
    onError?: (error?: any) => void;
    onClose?: () => void;
}

interface ModalContextType {
    // Текущее модальное окно
    currentModal: ModalConfig | null;

    // Очередь модальных окон
    queue: ModalConfig[];

    // Открыть модальное окно
    openModal: (config: ModalConfig) => void;

    // Закрыть текущее модальное окно
    closeModal: (result?: any) => void;

    // Закрыть с ошибкой
    closeWithError: (error?: any) => void;

    // Очистить всю очередь
    clearQueue: () => void;

    // Заменить текущее окно другим
    switchModal: (config: ModalConfig) => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

interface ModalProviderProps {
    children: ReactNode;
}

export function ModalProvider({children}: ModalProviderProps) {
    const [queue, setQueue] = useState<ModalConfig[]>([]);
    const currentModal = queue[0] || null;

    // Открыть новое модальное окно (добавить в очередь)
    const openModal = useCallback((config: ModalConfig) => {
        setQueue(prev => [...prev, config]);
    }, []);

    // Закрыть текущее модальное окно с результатом
    const closeModal = useCallback((result?: any) => {
        if (!currentModal) {
            return;
        }

        // Вызываем callback успеха только при успешном результате
        if (result !== undefined) {
            currentModal.onSuccess?.(result);
        }

        // Вызываем общий callback закрытия
        currentModal.onClose?.();

        // Убираем из очереди
        setQueue(prev => prev.slice(1));
    }, [currentModal]);

    // Закрыть с ошибкой
    const closeWithError = useCallback((error?: any) => {
        if (!currentModal) {
            return;
        }

        // Вызываем callback ошибки
        currentModal.onError?.(error);

        // Вызываем общий callback закрытия
        currentModal.onClose?.();

        // Убираем из очереди
        setQueue(prev => prev.slice(1));
    }, [currentModal]);

    // Заменить текущее модальное окно другим (без анимации закрытия-открытия)
    const switchModal = useCallback((config: ModalConfig) => {
        if (!currentModal) {
            return;
        }

        // Вызываем общий callback закрытия для текущей
        currentModal.onClose?.();

        // Заменяем текущее окно в очереди
        setQueue(prev => [config, ...prev.slice(1)]);
    }, [currentModal]);

    // Очистить всю очередь
    const clearQueue = useCallback(() => {
        setQueue([]);
    }, []);

    return (
        <ModalContext.Provider
            value={{
                currentModal,
                queue,
                openModal,
                closeModal,
                closeWithError,
                clearQueue,
                switchModal,
            }}
        >
            {children}
        </ModalContext.Provider>
    );
}

export function useModal() {
    const context = useContext(ModalContext);

    if (!context) {
        throw new Error('useModal must be used within ModalProvider');
    }

    return context;
}

// Вспомогательные хуки для конкретных типов модальных окон

export function useCallbackModal() {
    const {openModal} = useModal();

    return {
        open: (title?: string, locationName?: string, company?: CompanyData) => {
            openModal({
                type: 'callback',
                title: title,
                data: {locationName, company},
            });
        },
    };
}

export function useAuthModal() {
    const {openModal} = useModal();

    return {
        open: (canLogin?: boolean, canRegister?: boolean, onSuccess?: (user: any) => void) => {
            openModal({
                type: 'auth',
                data: {canLogin, canRegister},
                onSuccess,
            });
        },
    };
}

export function useInfoModal() {
    const {openModal} = useModal();

    return {
        open: (title: string, message: string, onClose?: () => void) => {
            openModal({
                type: 'info',
                title: title,
                data: {message},
                onClose,
            });
        },
    };
}

export function useRegisterModal() {
    const {openModal} = useModal();

    return {
        open: (canLogin?: boolean, canRegister?: boolean, onSuccess?: (user: any) => void) => {
            openModal({
                type: 'register',
                data: {canLogin, canRegister},
                onSuccess,
            });
        },
    };
}

export interface ProductRequestData {
    productName?: string;
    productArticle?: string;
    warehouse?: string | null;
    email?: string | null;
    phone?: string | null;
}

export function useProductRequestModal() {
    const {openModal} = useModal();

    return {
        open: (data: ProductRequestData, title?: string) => {
            openModal({
                type: 'product_request',
                title: title ?? 'Отправить запрос',
                data,
            });
        },
    };
}
