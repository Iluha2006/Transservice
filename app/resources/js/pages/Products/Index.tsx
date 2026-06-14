import { Head, usePage } from '@inertiajs/react';
import { Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useMemo } from 'react';
import FilterModal from '@/components/FilterProduct/FilterModal';
import { Header } from '@/components/Header';
import type { Product, PaginatedResponse } from '@/types/product';
import { getPaginationRange, isEllipsis } from '@/utils/pagination';
import ProductGrid from '../../components/ProductGrid';
import { productApi } from '../../services/productApi';
import type { CategoryOption, PartnerOption, PriceRange, ProductFilters, SortOption, WarehouseOption } from '../../types/filters';
import { Footer } from '@/components/Footer';


interface PageProps {
    [key: string]: unknown;
    products: PaginatedResponse<Product>;
    price_range: PriceRange;
    available_sorts: SortOption[];
    categories?: CategoryOption[];
    partners?: PartnerOption[];
    warehouses?: WarehouseOption[]
}
const Index = () => {
    const { products, price_range, available_sorts, categories, partners, warehouses } =
        usePage<PageProps>().props;

      

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentFilters, setCurrentFilters] = useState<ProductFilters>({});

    const currentPage = products.meta?.current_page ?? 1;
    const totalPages = products.meta?.last_page ?? 1;
    const totalItems = products.meta?.total ?? 0;


    const pageNumbers = useMemo(
        () => getPaginationRange(currentPage, totalPages),
        [currentPage, totalPages]
    );

    const handleApplyFilters = (newFilters: ProductFilters) => {
        setCurrentFilters(newFilters);
        productApi.applyFilters(newFilters);
    };

   
    
    const handleGoToPage = (page: number) => {
        if (page >= 1 && page <= totalPages && page !== currentPage) {
            productApi.goToPage(page, currentFilters);
        }
    };
      

     const handleResetFilters = () => {
        setCurrentFilters({});        
        productApi.resetFilters();    
    };

    return (
        <>
            <Header />
            <Head title="Каталог автозапчастей" />

            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Автозапчасти</h1>
                            <p className="mt-2 text-gray-600">
                                Найдено товаров: <span className="font-semibold">{totalItems}</span>
                            </p>
                        </div>


                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all font-medium shadow-sm hover:translate-y-[-1px] active:translate-y-0"
                            style={{
                                backgroundColor: 'rgb(26, 79, 126)',
                                color: 'var(--color-white)',
                                fontWeight: 'var(--font-weight-semibold)'
                            }}

                        >
                            <Filter className="w-5 h-5" />
                            Фильтры
                        </button>
                    </div>

                    <ProductGrid products={products.data} />

                    {totalPages > 1 && (
                        <div className="mt-8 flex items-center justify-center gap-1">
                            <button
                                onClick={() => handleGoToPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                className={`flex items-center justify-center w-9 h-9 rounded-lg transition-colors ${currentPage > 1
                                        ? 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                                        : 'bg-gray-100 border border-gray-200 text-gray-400 cursor-not-allowed'
                                    }`}
                                aria-label="Предыдущая страница"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>

                            {pageNumbers.map((page, index) =>
                                isEllipsis(page) ? (
                                    <span
                                        key={`ellipsis-${index}`}
                                        className="flex items-center justify-center w-9 h-9 text-gray-400"
                                    >
                                        ...
                                    </span>
                                ) : (

                                    <button
                                        key={page}
                                        onClick={() => handleGoToPage(page)}
                                        className={`flex items-center justify-center w-9 h-9 rounded-lg transition-colors font-medium text-sm ${currentPage === page
                                                ? 'text-white border border-blue-600'
                                                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                                            }`}
                                        style={currentPage === page ? { backgroundColor: 'rgb(26, 79, 126)' } : {}}
                                    >
                                        {page}
                                    </button>
                                )
                            )}

                            <button
                                onClick={() => handleGoToPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className={`flex items-center justify-center w-9 h-9 rounded-lg transition-colors ${currentPage < totalPages
                                        ? 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                                        : 'bg-gray-100 border border-gray-200 text-gray-400 cursor-not-allowed'
                                    }`}
                                aria-label="Следующая страница"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>
            
            </div>
<Footer/>
            <FilterModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onApply={handleApplyFilters}
                onReset={handleResetFilters}
                priceRange={price_range}
                availableSorts={available_sorts}
                categories={categories}
                partners={partners}
                warehouses={warehouses}
                currentFilters={currentFilters}
            />


        </>
    );
};

export default Index;