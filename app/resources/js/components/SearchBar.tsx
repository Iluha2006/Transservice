import {Search} from 'lucide-react';

export function SearchBar() {
    return (
        <div className="bg-white border-b border-border">
            <div className="container mx-auto px-4 py-4">
                <div className="relative max-w-3xl">
                    <input
                        type="text"
                        placeholder="Поиск по складам"
                        className="w-full px-4 py-3 pr-12 border border-ts-border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ts-brand-blue focus:border-transparent"
                    />
                    <button
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-ts-brand-blue text-white rounded hover:bg-ts-brand-blue-hover">
                        <Search className="w-5 h-5"/>
                    </button>
                </div>
            </div>
        </div>
    );
}
