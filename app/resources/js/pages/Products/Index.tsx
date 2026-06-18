import {Head, usePage} from '@inertiajs/react';
import {Filter, ChevronLeft, ChevronRight} from 'lucide-react';
import {useState, useMemo} from 'react';
import FilterModal from '@/components/FilterProduct/FilterModal';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import ProductGrid from '@/components/ProductGrid';
import {appRoutes} from '@/lib/app-routes';
import {productApi} from '@/services/productApi';
import type {
    CategoryOption,
    PartnerOption,
    PriceRange,
    ProductFilters,
    SortOption,
    WarehouseOption
} from '@/types/filters';
import type {Product, PaginatedResponse} from '@/types/product';
import {getPaginationRange, isEllipsis} from '@/utils/pagination';

import type {PageProps} from '@inertiajs/core';

interface ProductsPageProps extends PageProps {
    products?: PaginatedResponse<Product> | null;
    price_range: PriceRange;
    available_sorts: SortOption[];
    categories?: CategoryOption[];
    partners?: PartnerOption[];
    warehouses?: WarehouseOption[];
    name: string;
}

function SkeletonCard() {
    return (
        <div className="bg-white rounded-lg shadow-md border border-ts-border-input flex flex-col h-full p-4 motion-safe:animate-pulse">
            <div className="space-y-3">
                <div className="h-4 bg-ts-bg-gray rounded w-3/4"/>
                <div className="h-3 bg-ts-bg-gray rounded w-1/2"/>
                <div className="h-3 bg-ts-bg-gray rounded w-1/4"/>
            </div>
            <div className="mt-4 space-y-2">
                <div className="h-8 bg-ts-bg-gray rounded w-1/3"/>
                <div className="h-4 bg-ts-bg-gray rounded w-1/2"/>
            </div>
            <div className="mt-auto pt-4">
                <div className="h-10 bg-ts-bg-gray rounded"/>
            </div>
        </div>
    );
}

const Index = () => {
    const {products, price_range, available_sorts, categories, partners, warehouses, name} =
        usePage<ProductsPageProps>().props;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentFilters, setCurrentFilters] = useState<ProductFilters>({});

    const isLoading = !products;

    const currentPage = products?.meta?.current_page ?? 1;
    const totalPages = products?.meta?.last_page ?? 1;
    const totalItems = products?.meta?.total ?? 0;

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
            <Head title="Ассортимент">
                <meta name="description" content={`Ассортимент автозапчастей для коммерческого транспорта в ${name}. Более 5000 оригинальных деталей, 50+ брендов. Оптом и в розницу. Доставка по всей России.`}/>
                <meta property="og:title" content={`Ассортимент автозапчастей — ${name}`}/>
                <meta property="og:description" content="Каталог оригинальных автозапчастей для коммерческого транспорта. Более 5000 позиций, 50+ мировых брендов."/>
                <meta property="og:type" content="website"/>
                <link rel="canonical" href={appRoutes.products.url()}/>
            </Head>
            <Header/>

            <main className="min-h-screen bg-ts-bg-gray py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-ts-text-primary">Ассортимент</h1>
                            <p className="mt-2 text-ts-text-secondary">
                                Найдено товаров: <span className="font-semibold">{totalItems}</span>
                            </p>
                        </div>

                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all font-medium shadow-sm hover:translate-y-[-1px] active:translate-y-0 bg-ts-brand-blue text-white font-semibold"
                        >
                            <Filter className="w-5 h-5"/>
                            Фильтры
                        </button>
                    </div>

                    {isLoading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {Array.from({length: 8}).map((_, i) => (
                                <SkeletonCard key={i}/>
                            ))}
                        </div>
                    ) : (
                        <ProductGrid products={products.data}/>
                    )}

                    {!isLoading && totalPages > 1 && (
                        <div className="mt-8 flex items-center justify-center gap-1">
                            <button
                                onClick={() => handleGoToPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                className={`flex items-center justify-center w-9 h-9 rounded-lg transition-colors ${currentPage > 1
                                    ? 'bg-white border border-ts-border-input text-ts-text-primary hover:bg-ts-bg-gray'
                                    : 'bg-ts-bg-gray border border-ts-border-input text-ts-text-secondary cursor-not-allowed'
                                }`}
                                aria-label="Предыдущая страница"
                            >
                                <ChevronLeft className="w-4 h-4"/>
                            </button>

                            {pageNumbers.map((page, index) =>
                                isEllipsis(page) ? (
                                    <span
                                        key={`ellipsis-${index}`}
                                        className="flex items-center justify-center w-9 h-9 text-ts-text-secondary"
                                    >
                                        ...
                                    </span>
                                ) : (

                                    <button
                                        key={page}
                                        onClick={() => handleGoToPage(page)}
                                        className={`flex items-center justify-center w-9 h-9 rounded-lg transition-colors font-medium text-sm ${currentPage === page
                                            ? 'text-white border border-ts-brand-blue bg-ts-brand-blue'
                                            : 'bg-white border border-ts-border-input text-ts-text-primary hover:bg-ts-bg-gray'
                                        }`}
                                    >
                                        {page}
                                    </button>
                                )
                            )}

                            <button
                                onClick={() => handleGoToPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className={`flex items-center justify-center w-9 h-9 rounded-lg transition-colors ${currentPage < totalPages
                                    ? 'bg-white border border-ts-border-input text-ts-text-primary hover:bg-ts-bg-gray'
                                    : 'bg-ts-bg-gray border border-ts-border-input text-ts-text-secondary cursor-not-allowed'
                                }`}
                                aria-label="Следующая страница"
                            >
                                <ChevronRight className="w-4 h-4"/>
                            </button>
                        </div>
                    )}
                </div>

            </main>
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
