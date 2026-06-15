import { useState, memo, useCallback} from 'react';

import type { Product } from '@/types/product';
import ProductDelivery from './ProductDelivery';
import ProductFooter from './ProductFooter';
import ProductHeader from './ProductHeader';
import { useAddToCart } from '@/hooks/useAddToCart';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const [isAdding, setIsAdding] = useState(false);
    const { addToCart } = useAddToCart();

    const handleAddToCart = useCallback(() => {
        if (isAdding) {
            return;
        }

        addToCart(product.offer_id, 1, () => {
            setIsAdding(true);
            setTimeout(() => setIsAdding(false), 1500);
        });
    }, [isAdding, addToCart, product.offer_id]);

    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border border-ts-border-input flex flex-col h-full p-4">
            <ProductHeader
                article={product.article}
                name={product.name}
                supplier={product.supplier}
            />

            <ProductDelivery days={product.delivery_days} />

            <ProductFooter
                price={product.price}
                stock={product.stock}
                isAdding={isAdding}
                onAddToCart={handleAddToCart}
            />
        </div>
    );
};

export default memo(ProductCard);
