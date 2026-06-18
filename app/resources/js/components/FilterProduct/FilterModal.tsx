import { memo, useState, useEffect } from 'react';
import type {
    PriceRange,
    SortOption,
    ProductFilters,
    CategoryOption,
    PartnerOption,
    WarehouseOption,
} from '../../types/filters';
import FilterModalFooter from './FilterModalFooter';
import FilterModalHeader from './FilterModalHeader';
import FilterSelect from './FilterSelect';
import PriceRangeFilter from './PriceRangeFilter';

interface FilterModalProps {
    isOpen: boolean;
    onClose: () => void;
    onApply: (filters: ProductFilters) => void;
    onReset: () => void;
    priceRange?: PriceRange;
    availableSorts?: SortOption[];
    categories?: CategoryOption[];
    partners?: PartnerOption[];
    warehouses?: WarehouseOption[];
    currentFilters: ProductFilters;
}

const FilterModal = memo(({
    isOpen,
    onClose,
    onApply,
    onReset,
    priceRange,
    availableSorts,
    categories,
    partners,
    warehouses,
    currentFilters
}: FilterModalProps) => {
    const [sortBy, setSortBy] = useState(currentFilters.sort_by || '');
    const [sortDir, setSortDir] = useState(currentFilters.sort_dir || '');
    const [priceMin, setPriceMin] = useState(currentFilters.price_min?.toString() || '');
    const [priceMax, setPriceMax] = useState(currentFilters.price_max?.toString() || '');
    const [categoryId, setCategoryId] = useState(currentFilters.category_id || '');
    const [partnerId, setPartnerId] = useState(currentFilters.partner_id || '');
    const [warehouseId, setWarehouseId] = useState(currentFilters.warehouse_id || '');

    useEffect(() => {
        if (isOpen) {
            setSortBy(currentFilters.sort_by || '');
            setSortDir(currentFilters.sort_dir || '');
            setPriceMin(currentFilters.price_min?.toString() || '');
            setPriceMax(currentFilters.price_max?.toString() || '');
            setCategoryId(currentFilters.category_id || '');
            setPartnerId(currentFilters.partner_id || '');
            setWarehouseId(currentFilters.warehouse_id || '');
        }
    }, [isOpen, currentFilters]);

    const handleApply = () => {
        const newFilters: ProductFilters = {};

        if (sortBy) {
            newFilters.sort_by = sortBy;
            newFilters.sort_dir = sortDir || 'asc';
        }
    
        if (priceMin) {
            newFilters.price_min = Math.floor(parseFloat(priceMin));
        }

        if (priceMax) {
            newFilters.price_max = Math.floor(parseFloat(priceMax));
        }
    
        if (categoryId) {
            newFilters.category_id = categoryId;
        }

        if (partnerId) {
            newFilters.partner_id = partnerId;
        }

        if (warehouseId) {
            newFilters.warehouse_id = warehouseId;
        }

        onApply(newFilters);
        onClose();
    };

    const handleReset = () => {
        setSortBy('');
        setSortDir('');
        setPriceMin('');
        setPriceMax('');
        setCategoryId('');
        setPartnerId('');
        setWarehouseId('');
        onReset();
        onClose();
    };

    if (!isOpen) {
        return null;
    }

    return (
        <>
            <div
                className="fixed inset-0 bg-black/30 z-40"
                onClick={onClose}
            />

            <div className="fixed inset-y-0 right-0 w-full sm:w-80 bg-white shadow-2xl flex flex-col z-50 animate-slide-in">
                <FilterModalHeader onClose={onClose} />

                <div className="flex-1 overflow-y-auto p-4 space-y-5">
                  
                    {availableSorts && availableSorts.length > 0 && (
                        <FilterSelect
                            label="Сортировка"
                            value={sortBy}
                            options={availableSorts}
                            onChange={setSortBy}
                        />
                    )}

                
                    {priceRange && (
                        <PriceRangeFilter
                            priceRange={{
                                min: Math.floor(priceRange.min),
                                max: Math.floor(priceRange.max)
                            }}
                            min={priceMin}
                            max={priceMax}
                            onMinChange={setPriceMin}
                            onMaxChange={setPriceMax}
                        />
                    )}

                    {categories && categories.length > 0 && (
                        <FilterSelect
                            label="Категория"
                            value={categoryId}
                            options={categories}
                            placeholder="Все категории"
                            onChange={setCategoryId}
                        />
                    )}

                    {partners && partners.length > 0 && (
                        <FilterSelect
                            label="Поставщик"
                            value={partnerId}
                            options={partners}
                            placeholder="Все поставщики"
                            onChange={setPartnerId}
                        />
                    )}

                    {warehouses && warehouses.length > 0 && (
                        <FilterSelect
                            label="Склад"
                            value={warehouseId}
                            options={warehouses}
                            placeholder="Все склады"
                            onChange={setWarehouseId}
                        />
                    )}
                </div>

                <FilterModalFooter onReset={handleReset} onApply={handleApply} />
            </div>
        </>
    );
});

FilterModal.displayName = 'FilterModal';
export default FilterModal;