import { useState, memo} from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/cartSlice';
import type { Product } from '@/types/product';
import ProductDelivery from './ProductDelivery';
import ProductFooter from './ProductFooter';
import ProductHeader from './ProductHeader';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
     const [isAdding, setIsAdding] = useState(false);
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        if (isAdding) { 
            return;
        }

        setIsAdding(true);
        
        console.log('Добавление в корзину:', product);
        
        dispatch(addToCart({
            id: product.id,
            article: product.article,
            name: product.name,
            supplier: product.supplier,
            price: product.price,
            currency: product.currency,
            stock: product.stock,
            delivery_days: product.delivery_days,
        }));

       setTimeout(() => setIsAdding(false), 1500);
    };


    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-200 flex flex-col h-full p-4">
            <ProductHeader 
                article={product.article} 
                name={product.name} 
                supplier={product.supplier} 
            />
            
            <ProductDelivery days={product.delivery_days} />
            
            <ProductFooter 
                price={product.price}
                currency={product.currency}
                stock={product.stock}
                isAdding={isAdding}
                onAddToCart={handleAddToCart}
            />
        </div>
    );
};

export default memo(ProductCard);