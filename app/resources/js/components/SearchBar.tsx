import {Search} from 'lucide-react';
import type {SyntheticEvent} from 'react';

export type SearchType = 'starts_with_number' | 'exact_number' | 'by_name';

const searchTypeLabels: Record<SearchType, string> = {
    exact_number: 'Точно по номеру',
    starts_with_number: 'По номеру с начала',
    by_name: 'По наименованию',
};

const searchTypes: SearchType[] = ['exact_number', 'starts_with_number', 'by_name'];

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    onSubmit: (e: SyntheticEvent<HTMLFormElement>) => void;
    placeholder?: string;
    searchType?: SearchType;
    onSearchTypeChange?: (type: SearchType) => void;
}

export function SearchBar({value, onChange, onSubmit, placeholder, searchType, onSearchTypeChange}: SearchBarProps) {
    return (
        <div className="space-y-2">
            <form onSubmit={onSubmit} className="relative flex">
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder ?? 'Введите артикул или название детали...'}
                    className="flex-1 px-4 py-2.5 sm:px-5 sm:py-3 text-sm text-ts-text-primary placeholder:text-ts-text-secondary focus:outline-none focus:ring-2 focus:ring-ts-brand-blue bg-white border border-ts-border-input rounded-l-md"
                />
                <button
                    type="submit"
                    className="px-3 sm:px-4 text-white bg-ts-brand-blue flex items-center justify-center hover:opacity-90 transition-opacity shrink-0 rounded-r-md"
                >
                    <Search className="w-5 h-5"/>
                </button>
            </form>
            {onSearchTypeChange && (
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {searchTypes.map((type) => (
                        <button
                            key={type}
                            type="button"
                            onClick={() => onSearchTypeChange(type)}
                            className={`
                                px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors
                                ${searchType === type
                                    ? 'bg-white text-ts-brand-blue shadow-sm'
                                    : 'bg-white/10 text-white hover:bg-white/20'
                                }
                            `}
                        >
                            {searchTypeLabels[type]}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
