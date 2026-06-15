
import type { PriceRange } from '../../types/filters';

interface PriceRangeFilterProps {
    priceRange?: PriceRange;  
    min: string;
    max: string;
    onMinChange: (value: string) => void;
    onMaxChange: (value: string) => void;
}

const PriceRangeFilter = ({ 
    priceRange = { min: 0, max: 100000 },  
    min, 
    max, 
    onMinChange, 
    onMaxChange 
}: PriceRangeFilterProps) => {
    return (
        <div>
            <label className="block text-xs font-medium text-ts-text-primary mb-1.5">
                Цена (₽)
            </label>
            <div className="flex items-center gap-2">
                <input
                    type="number"
                    value={min}
                    onChange={(e) => onMinChange(e.target.value)}
                    placeholder={`От ${priceRange.min}`}
                    min={priceRange.min}
                    max={priceRange.max}
                    className="w-full px-3 py-2.5 text-sm text-ts-text-primary border border-ts-border-input rounded-lg focus:ring-2 focus:ring-ts-brand-blue focus:border-ts-brand-blue"
                />
                <span className="text-ts-text-secondary text-sm">—</span>
                <input
                    type="number"
                    value={max}
                    onChange={(e) => onMaxChange(e.target.value)}
                    placeholder={`До ${priceRange.max}`}
                    min={priceRange.min}
                    max={priceRange.max}
                    className="w-full px-3 py-2.5 text-sm text-ts-text-primary border border-ts-border-input rounded-lg focus:ring-2 focus:ring-ts-brand-blue focus:border-ts-brand-blue"
                />
            </div>
        </div>
    );
};

export default PriceRangeFilter;