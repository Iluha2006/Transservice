import {Search} from 'lucide-react';
import type {SyntheticEvent} from 'react';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    onSubmit: (e: SyntheticEvent<HTMLFormElement>) => void;
    placeholder?: string;
}

export function SearchBar({value, onChange, onSubmit, placeholder}: SearchBarProps) {
    return (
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
    );
}
