

import { X, SlidersHorizontal } from 'lucide-react';

interface FilterModalHeaderProps {
    onClose: () => void;
}

const FilterModalHeader = ({ onClose }: FilterModalHeaderProps) => {
    return (
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-linear-to-r from-blue-50 to-white">
            <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-blue-600" />
                <h2 className="text-base font-bold text-gray-900">Фильтры</h2>
            </div>
            <button
                onClick={onClose}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                aria-label="Закрыть"
            >
                <X className="w-5 h-5 text-gray-600" />
            </button>
        </div>
    );
};

export default FilterModalHeader;