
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
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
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
                    className="w-full px-3 py-2.5 text-sm text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <span className="text-gray-400 text-sm">—</span>
                <input
                    type="number"
                    value={max}
                    onChange={(e) => onMaxChange(e.target.value)}
                    placeholder={`До ${priceRange.max}`}
                    min={priceRange.min}
                    max={priceRange.max}
                    className="w-full px-3 py-2.5 text-sm text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
            </div>
        </div>
    );
};

export default PriceRangeFilter;