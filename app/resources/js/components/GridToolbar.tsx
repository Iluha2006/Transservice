import { ArrowUp, ArrowDown, ArrowUpDown, SlidersHorizontal, X } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

interface SortField {
    key: string;
    label: string;
}

interface GridToolbarProps {
    sortFields?: readonly SortField[];
    sortBy?: string | null;
    sortDir?: string | null;
    onSort?: (field: string) => void;
    perPage: number;
    perPageOptions: readonly number[];
    onPerPageChange: (value: number) => void;
}

export function GridToolbar({
    sortFields,
    sortBy,
    sortDir,
    onSort,
    perPage,
    perPageOptions,
    onPerPageChange,
}: GridToolbarProps) {
    const [showMobileSort, setShowMobileSort] = useState(false);
    const mobileSortRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (mobileSortRef.current && !mobileSortRef.current.contains(e.target as Node)) {
                setShowMobileSort(false);
            }
        };

        if (showMobileSort) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [showMobileSort]);

    return (
        <>
            <div className="hidden lg:flex items-center justify-end mb-3">
                <div className="flex items-center gap-2 text-sm text-ts-text-secondary">
                    <span>Показывать по:</span>
                    <select
                        value={perPage}
                        onChange={(e) => onPerPageChange(Number(e.target.value))}
                        className="bg-white border border-ts-border-input rounded-md px-2 py-1.5 text-ts-text-primary font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ts-brand-blue"
                    >
                        {perPageOptions.map((option) => (
                            <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="flex lg:hidden items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-sm text-ts-text-secondary">
                    <span>Показывать по:</span>
                    <select
                        value={perPage}
                        onChange={(e) => onPerPageChange(Number(e.target.value))}
                        className="bg-white border border-ts-border-input rounded-md px-2 py-1.5 text-ts-text-primary font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ts-brand-blue"
                    >
                        {perPageOptions.map((option) => (
                            <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                </div>
                {onSort && sortFields && (
                    <div className="relative" ref={mobileSortRef}>
                        <button
                            onClick={() => setShowMobileSort(!showMobileSort)}
                            className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-md border transition-colors ${showMobileSort ? 'bg-ts-brand-blue text-white border-ts-brand-blue' : 'bg-white border-ts-border-input text-ts-text-primary hover:bg-ts-bg-gray'}`}
                        >
                            <SlidersHorizontal className="w-4 h-4" />
                            <span>Сортировка</span>
                        </button>

                        {showMobileSort && (
                            <div className="absolute right-0 top-full mt-2 z-50 bg-white border border-ts-border-input rounded-lg shadow-lg p-3 min-w-[220px]">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-sm font-semibold text-ts-text-primary">Сортировка</span>
                                    <button onClick={() => setShowMobileSort(false)} className="text-ts-text-secondary hover:text-ts-text-primary">
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="space-y-1">
                                    {sortFields.map(({ key, label }) => {
                                        const isActive = sortBy === key;
                                        const showAsc = isActive && sortDir === 'asc';
                                        const showDesc = isActive && sortDir === 'desc';

                                        return (
                                            <button
                                                key={key}
                                                onClick={() => {
                                                    onSort(key);
                                                    setShowMobileSort(false);
                                                }}
                                                className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm rounded-md transition-colors ${isActive ? 'bg-ts-brand-blue/10 text-ts-brand-blue font-medium' : 'text-ts-text-primary hover:bg-ts-bg-gray'}`}
                                            >
                                                <span>{label}</span>
                                                {showAsc && <ArrowUp className="w-4 h-4 shrink-0" />}
                                                {showDesc && <ArrowDown className="w-4 h-4 shrink-0" />}
                                                {!isActive && <ArrowUpDown className="w-4 h-4 text-ts-text-secondary shrink-0" />}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </>
    );
}
