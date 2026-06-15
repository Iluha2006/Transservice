import { Clock } from 'lucide-react';
import { memo } from 'react';

interface ProductDeliveryProps {
    days: any;
}

const ProductDelivery = memo(({ days }: ProductDeliveryProps) => {
    return (
        <div className="flex items-center text-sm text-ts-brand-blue mt-3">
            <Clock className="w-4 h-4 mr-2 shrink-0" />
            <span>Доставка:</span>
            <span className="font-semibold ml-1">{days} дн.</span>
        </div>
    );
});

ProductDelivery.displayName = 'ProductDelivery';
export default ProductDelivery;