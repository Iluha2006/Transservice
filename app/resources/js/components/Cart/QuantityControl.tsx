import { Minus, Plus } from 'lucide-react';
import { useState, useRef, useEffect, useCallback } from 'react';
import { cartApi } from '@/services/cartApi';

interface QuantityControlProps {
    id: number;
    quantity: number;
    stock: number;
}

export const QuantityControl = ({ id, quantity, stock }: QuantityControlProps) => {
    const [localQty, setLocalQty] = useState(quantity);
    const [loading, setLoading] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const idRef = useRef(id);
    const stockRef = useRef(stock);
    const inFlightRef = useRef(false);

    useEffect(() => {
        idRef.current = id;
    }, [id]);

    useEffect(() => {
        stockRef.current = stock;
    }, [stock]);

    const sendUpdate = useCallback(async (qty: number) => {
        if (inFlightRef.current) {
            return;
        }

        inFlightRef.current = true;
        setLoading(true);

        try {
            await cartApi.update(idRef.current, qty);
        } finally {
            inFlightRef.current = false;
            setLoading(false);
        }
    }, []);

    const debouncedUpdate = useCallback((newQty: number) => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        timerRef.current = setTimeout(() => {
            const safeQty = Math.max(1, Math.min(stockRef.current, newQty));

            sendUpdate(safeQty);
        }, 600);
    }, [sendUpdate]);

    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, []);

    const handleDecrement = () => {
        const next = Math.max(1, localQty - 1);

        setLocalQty(next);
        debouncedUpdate(next);
    };

    const handleIncrement = () => {
        if (stock <= 0) {
            return;
        }

        const next = Math.min(stock, localQty + 1);

        setLocalQty(next);
        debouncedUpdate(next);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value;

        const parsed = parseInt(raw, 10);

        if (raw === '' || isNaN(parsed)) {
            setLocalQty(1);

            return;
        }

        const clamped = Math.max(1, Math.min(stock, parsed));

        setLocalQty(clamped);
        debouncedUpdate(clamped);
    };

    const handleBlur = () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }

        const safeQty = Math.max(1, Math.min(stock, localQty));

        if (safeQty !== localQty) {
            setLocalQty(safeQty);
        }

        sendUpdate(safeQty);
    };

    return (
        <div className="flex items-center rounded-lg overflow-hidden shadow-sm">
            <button
                onClick={handleDecrement}
                disabled={localQty <= 1 || loading}
                className="flex items-center justify-center w-11 h-11 transition-all duration-200 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-white bg-ts-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ts-brand-blue"
                title="Уменьшить количество"
            >
                <Minus className="w-5 h-5" strokeWidth={2.5} />
            </button>

            <input
                type="number"
                value={localQty}
                onChange={handleInputChange}
                onBlur={handleBlur}
                disabled={loading}
                min={1}
                max={stock}
                className="w-[60px] px-2 py-2 font-bold text-base text-ts-text-primary bg-white border-y border-ts-border-input text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ts-brand-blue disabled:bg-ts-bg-gray disabled:cursor-not-allowed"
            />

            <button
                onClick={handleIncrement}
                disabled={localQty >= stock || loading}
                className={`flex items-center justify-center w-11 h-11 transition-all duration-200 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ts-brand-blue ${localQty >= stock ? 'bg-ts-text-secondary' : 'bg-ts-brand-blue'}`}
                title={localQty >= stock ? 'Максимальное количество' : 'Увеличить количество'}
            >
                <Plus className="w-5 h-5" strokeWidth={2.5} />
            </button>
        </div>
    );
};
