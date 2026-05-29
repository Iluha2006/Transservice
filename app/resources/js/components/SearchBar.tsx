import {Search} from 'lucide-react';

export function SearchBar() {
    return (
        <div className="bg-white border-b border-border">
            <div className="container mx-auto px-4 py-4">
                <div className="relative max-w-3xl">
                    <input
                        type="text"
                        placeholder="Поиск по складам"
                        className="w-full px-4 py-3 pr-12 border border-[#e0e0e0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066cc] focus:border-transparent"
                    />
                    <button
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#0066cc] text-white rounded hover:bg-[#0052a3]">
                        <Search className="w-5 h-5"/>
                    </button>
                </div>
            </div>
        </div>
    );
}
