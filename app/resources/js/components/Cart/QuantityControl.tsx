
import { Minus, Plus } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { updateQuantity } from '@/store/cartSlice';

interface QuantityControlProps {
    id: string;
    quantity: number;
    stock: number;
}

export const QuantityControl = ({ id, quantity, stock }: QuantityControlProps) => {
    const dispatch = useDispatch();

    return (
        <div className="flex items-center rounded-lg overflow-hidden shadow-sm">
            <button
                onClick={() => dispatch(updateQuantity({ id, quantity: quantity - 1 }))}
                disabled={quantity <= 1}
                className="flex items-center justify-center w-10 h-10 transition-all duration-200 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ backgroundColor: 'rgb(26, 79, 126)', color: 'white' }}
                title="Уменьшить количество"
            >
                <Minus className="w-5 h-5" strokeWidth={2.5} />
            </button>

            <span className="px-4 py-2 font-bold text-base text-gray-900 bg-white border-y border-gray-300 min-w-[50px] text-center">
                {quantity}
            </span>

            <button
                onClick={() => dispatch(updateQuantity({ id, quantity: quantity + 1 }))}
                disabled={quantity >= stock}
                className="flex items-center justify-center w-10 h-10 transition-all duration-200 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                    backgroundColor: quantity >= stock ? 'rgb(156, 163, 175)' : 'rgb(26, 79, 126)',
                    color: 'white',
                }}
                title={quantity >= stock ? 'Максимальное количество' : 'Увеличить количество'}
            >
                <Plus className="w-5 h-5" strokeWidth={2.5} />
            </button>
        </div>
    );
};