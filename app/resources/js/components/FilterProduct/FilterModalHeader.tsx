

import { X, SlidersHorizontal } from 'lucide-react';

interface FilterModalHeaderProps {
    onClose: () => void;
}

const FilterModalHeader = ({ onClose }: FilterModalHeaderProps) => {
    return (
        <div className="flex items-center justify-between p-4 border-b border-ts-border-input bg-linear-to-r from-ts-bg-gray to-white">
            <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-ts-brand-blue" />
                <h2 className="text-base font-bold text-ts-text-primary">Фильтры</h2>
            </div>
            <button
                onClick={onClose}
                className="p-2 hover:bg-ts-bg-gray rounded-lg transition-colors"
                aria-label="Закрыть"
            >
                <X className="w-5 h-5 text-ts-text-secondary" />
            </button>
        </div>
    );
};

export default FilterModalHeader;