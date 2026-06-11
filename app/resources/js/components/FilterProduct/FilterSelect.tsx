import type { SortOption, CategoryOption, PartnerOption, WarehouseOption } from '@/types/filters';

type FilterOption = SortOption | CategoryOption | PartnerOption | WarehouseOption;

interface FilterSelectProps {
    label: string;
    value: string | undefined;
    options: FilterOption[];
    placeholder?: string;
    onChange: (value: string) => void;
}

const FilterSelect = ({ label, value, options, placeholder, onChange }: FilterSelectProps) => {
    return (
        <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                {label}
            </label>
            
        
            <select
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-3 py-2.5 text-sm text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--btn-primary-bg)] focus:border-[var(--btn-primary-bg)] bg-white
                          md:py-2.5 md:text-sm
                          sm:py-3 sm:text-base sm:px-4 "
                style={{
                    fontSize: '16px', 
                }}
                size={1}
            >
                {placeholder && <option value="">{placeholder}</option>}
                
                {options.map((option) => (
                    <option 
                    className="py-1 text-sm"
                    key={option.value} value={option.value.toString()}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default FilterSelect;  