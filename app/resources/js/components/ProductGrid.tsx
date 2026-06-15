
import type { Product } from '@/types/product';
import ProductCard from './ProductCardTrasservice/ProductCard';


interface ProductGridProps {
    products: Product[];
}

const ProductGrid = ({ products }: ProductGridProps) => {
    if (!products || products.length === 0) {
        return (
            <div className="text-center py-12">
               
                <h3 className="mt-2 text-sm font-medium text-ts-text-primary">
                    Товары не найдены
                </h3>
                <p className="mt-1 text-sm text-ts-text-secondary">
                    Попробуйте изменить параметры поиска.
                </p>
            </div>
        );
    }

    return (


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
         
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
};

export default ProductGrid;