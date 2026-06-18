import type { PageProps } from '@inertiajs/core';
import { Head, usePage } from '@inertiajs/react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { useState } from 'react';
import { Footer } from '@/components/Footer';
import { GridSkeleton } from '@/components/GridSkeleton';
import { GridToolbar } from '@/components/GridToolbar';
import { Header } from '@/components/Header';
import { Pagination } from '@/components/Pagination';
import ProductGrid from '@/components/ProductGrid';
import { appRoutes } from '@/lib/app-routes';
import { productApi } from '@/services/productApi';
import type { ProductFilters } from '@/types/filters';
import type { Product, PaginatedResponse } from '@/types/product';

interface ProductsPageProps extends PageProps {
    products?: PaginatedResponse<Product> | null;
}

const sortFields = [
    { key: 'supplier', label: 'Производитель' },
    { key: 'article', label: 'Номер' },
    { key: 'name', label: 'Наименование' },
    { key: 'price', label: 'Цена' },
    { key: 'stock', label: 'Наличие' },
] as const;

const perPageOptions = [15, 25, 50] as const;

const Index = () => {
    const { products } = usePage<ProductsPageProps>().props;

    const [currentFilters, setCurrentFilters] = useState<ProductFilters>({});

    const isLoading = !products;

    const currentPage = products?.meta?.current_page ?? 1;
    const totalPages = products?.meta?.last_page ?? 1;
    const totalItems = products?.meta?.total ?? 0;
    const perPage = products?.meta?.per_page ?? 15;
    const sortBy = currentFilters.sort_by;
    const sortDir = currentFilters.sort_dir;

    const handleSort = (field: string) => {
        const { sort_by: currentSortBy, sort_dir: currentSortDir } = currentFilters;
        let newSortBy: string | undefined;
        let newSortDir: string | undefined;

        if (currentSortBy === field) {
            if (currentSortDir === 'asc') {
                newSortDir = 'desc';
                newSortBy = field;
            } else {
                newSortBy = undefined;
                newSortDir = undefined;
            }
        } else {
            newSortBy = field;
            newSortDir = 'asc';
        }

        const newFilters: ProductFilters = {
            ...currentFilters,
            sort_by: newSortBy,
            sort_dir: newSortDir,
            page: 1,
        };
        setCurrentFilters(newFilters);
        productApi.applyFilters(newFilters);
    };

    const handlePerPageChange = (newPerPage: number) => {
        const newFilters = { ...currentFilters, per_page: newPerPage, page: 1 };
        setCurrentFilters(newFilters);
        productApi.applyFilters(newFilters);
    };

    const handleGoToPage = (page: number) => {
        productApi.goToPage(page, currentFilters);
    };

    return (
        <>
            <Head title="Ассортимент">
                <meta name="description" content="Ассортимент автозапчастей для коммерческого транспорта. Более 5000 оригинальных деталей, 50+ брендов. Оптом и в розницу. Доставка по всей России." />
                <meta property="og:title" content="Ассортимент автозапчастей" />
                <meta property="og:description" content="Каталог оригинальных автозапчастей для коммерческого транспорта. Более 5000 позиций, 50+ мировых брендов." />
                <meta property="og:type" content="website" />
                <link rel="canonical" href={appRoutes.products.url()} />
            </Head>
            <Header />

            <main className="min-h-screen bg-ts-bg-gray py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-ts-text-primary">Ассортимент</h1>
                        <p className="mt-2 text-ts-text-secondary">
                            Найдено товаров: <span className="font-semibold">{totalItems}</span>
                        </p>
                    </div>

                    <div>
                        {!isLoading && (
                            <GridToolbar
                                sortFields={sortFields}
                                sortBy={sortBy}
                                sortDir={sortDir}
                                onSort={handleSort}
                                perPage={perPage}
                                perPageOptions={perPageOptions}
                                onPerPageChange={handlePerPageChange}
                            />
                        )}

                        {isLoading ? (
                            <GridSkeleton />
                        ) : (
                            <ProductGrid
                                products={products.data}
                                sortFields={sortFields}
                                onSort={handleSort}
                                renderSortIcon={(field: string) => {
                                    if (sortBy === field) {
                                        return sortDir === 'desc' ? <ArrowDown className="w-4 h-4" /> : <ArrowUp className="w-4 h-4" />;
                                    }

                                    return <ArrowUpDown className="w-4 h-4 text-ts-text-secondary" />;
                                }}
                                renderSortClass={(field: string) => {
                                    if (sortBy === field) {
                                        return 'text-ts-brand-blue font-semibold';
                                    }

                                    return 'text-ts-text-secondary hover:text-ts-text-primary';
                                }}
                            />
                        )}

                        {!isLoading && totalPages > 1 && (
                            <div className="mt-8">
                                <Pagination
                                    currentPage={currentPage}
                                    lastPage={totalPages}
                                    onPageChange={handleGoToPage}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Index;
