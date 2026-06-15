import { Minus, Plus } from 'lucide-react';
import { cartApi } from '@/services/cartApi';

interface QuantityControlProps {
    id: number;
    quantity: number;
    stock: number;
}

export const QuantityControl = ({ id, quantity, stock }: QuantityControlProps) => {
    return (
        <div className="flex items-center rounded-lg overflow-hidden shadow-sm">
            <button
                onClick={() => cartApi.update(id, quantity - 1)}
                disabled={quantity <= 1}
                className="flex items-center justify-center w-10 h-10 transition-all duration-200 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-white bg-ts-brand-blue"
                title="Уменьшить количество"
            >
                <Minus className="w-5 h-5" strokeWidth={2.5} />
            </button>

            <span className="px-4 py-2 font-bold text-base text-ts-text-primary bg-white border-y border-ts-border-input min-w-[50px] text-center">
                {quantity}
            </span>

            <button
                onClick={() => cartApi.update(id, quantity + 1)}
                disabled={quantity >= stock}
                className={`flex items-center justify-center w-10 h-10 transition-all duration-200 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-white ${quantity >= stock ? 'bg-ts-text-secondary' : 'bg-ts-brand-blue'}`}
                title={quantity >= stock ? 'Максимальное количество' : 'Увеличить количество'}
            >
                <Plus className="w-5 h-5" strokeWidth={2.5} />
            </button>
        </div>
    );
};
