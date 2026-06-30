import { Head, usePage, router } from '@inertiajs/react';
import { AlertCircle } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { GridSkeleton } from '@/components/GridSkeleton';
import { GridToolbar } from '@/components/GridToolbar';
import { Header } from '@/components/Header';
import { Pagination } from '@/components/Pagination';
import type {SearchType} from '@/components/SearchBar';
import { SearchGrid } from '@/components/SearchGrid';
import { appRoutes } from '@/lib/app-routes';

interface SearchProduct {
    id: string;
    name: string;
    code: string | null;
    barcode: string | null;
    brand: string | null;
    category: string | null;
    image: string | null;
    min_price: number | null;
    in_stock: boolean;
    stock_quantity: number;
    offer_id: string | null;
}

interface SearchResult {
    query: string;
    pagination: {
        page: number;
        limit: number;
        total: number;
        has_next: boolean;
    };
    items: SearchProduct[];
}

interface Props {
    query: string;
    search_type?: SearchType | null;
    products?: SearchResult | null;
    sort_by?: string | null;
    sort_dir?: string | null;
    per_page?: number;
}

const sortFields = [
    { key: 'supplier', label: 'Производитель' },
    { key: 'article', label: 'Номер' },
    { key: 'name', label: 'Наименование' },
    { key: 'price', label: 'Цена' },
    { key: 'stock', label: 'Наличие' },
] as const;

const perPageOptions = [15, 25, 50] as const;

export default function SearchResults({ query, search_type, products, sort_by, sort_dir, per_page }: Props) {
    const { name } = usePage<{ name: string }>().props;
    const isLoading = !products;
    const currentPerPage = per_page ?? 15;

    const currentSearchType = search_type ?? 'exact_number';

    function buildSearchParams(overrides: Record<string, string | number | undefined | null>): Record<string, string | number> {
        const params: Record<string, string | number> = {q: query, search_type: currentSearchType};

        if (sort_by) {
            params.sort_by = sort_by;
        }

        if (sort_dir) {
            params.sort_dir = sort_dir;
        }

        if (currentPerPage !== 15) {
            params.per_page = currentPerPage;
        }

        const cleanOverrides: Record<string, string | number> = {};

        for (const [key, value] of Object.entries(overrides)) {
            if (value != null) {
                cleanOverrides[key] = value;
            }
        }

        return {...params, ...cleanOverrides};
    }

    const handleSort = (field: string) => {
        const newSortDir = sort_by === field && sort_dir === 'asc' ? 'desc' : 'asc';
        const newSortBy = sort_by === field && sort_dir === 'desc' ? undefined : field;

        router.get(
            appRoutes.search.url(),
            buildSearchParams({sort_by: newSortBy, sort_dir: newSortBy ? newSortDir : undefined, page: 1}),
            {preserveState: true, replace: true},
        );
    };

    const handlePerPageChange = (newPerPage: number) => {
        router.get(
            appRoutes.search.url(),
            buildSearchParams({per_page: newPerPage, page: 1}),
            {preserveState: true, replace: true},
        );
    };

    return (
        <>
            <Head title={`Поиск: ${query}`}>
                <meta name="description" content={`Поиск автозапчастей по запросу «${query}» в каталоге ${name}. Оригинальные детали для коммерческого транспорта: грузовые, автобусы, спецтехника. Более 5000 позиций.`} />
                <meta property="og:title" content={`Поиск: ${query} — ${name}`} />
                <meta property="og:description" content={`Результаты поиска автозапчастей по запросу «${query}». Каталог оригинальных деталей для коммерческого транспорта.`} />
                <meta property="og:type" content="website" />
                <link rel="canonical" href={`${appRoutes.search.url()}?q=${encodeURIComponent(query)}&search_type=${currentSearchType}`} />
            </Head>
            <div className="min-h-screen bg-ts-bg-gray">
                <Header query={query} searchType={currentSearchType} />

                <main className="min-h-screen bg-ts-bg-gray py-8">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="mb-6">
                            <h1 className="text-3xl font-bold text-ts-text-primary">
                                Поиск
                            </h1>
                        </div>

                        {isLoading ? (
                            <>
                                <div className="h-4 bg-ts-bg-gray rounded w-48 motion-safe:animate-pulse mb-4" />
                                <GridSkeleton />
                            </>
                        ) : products.items.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-16 text-center">
                                <AlertCircle className="w-12 h-12 text-ts-text-secondary mb-4" />
                                <p className="text-lg text-ts-text-primary font-medium mb-1">
                                    Ничего не найдено
                                </p>
                                <p className="text-sm text-ts-text-secondary">
                                    Попробуйте изменить запрос &laquo;{products.query}&raquo;
                                </p>
                            </div>
                        ) : (
                            <>
                                <p className="text-sm text-ts-text-secondary mb-4">
                                    Найдено {products.pagination.total} позиций по
                                    запросу &laquo;{products.query}&raquo;
                                </p>

                                <GridToolbar
                                    sortFields={sortFields}
                                    sortBy={sort_by}
                                    sortDir={sort_dir}
                                    onSort={handleSort}
                                    perPage={currentPerPage}
                                    perPageOptions={perPageOptions}
                                    onPerPageChange={handlePerPageChange}
                                />

                                <SearchGrid
                                    items={products.items}
                                    sortFields={sortFields}
                                    sortBy={sort_by}
                                    sortDir={sort_dir}
                                    onSort={handleSort}
                                />

                                <div className="mt-6">
                                    <Pagination
                                        currentPage={products.pagination.page}
                                        lastPage={Math.max(1, Math.ceil(products.pagination.total / products.pagination.limit))}
                                        getPageHref={(page) => {
                                            const params = new URLSearchParams({q: products.query, search_type: currentSearchType, page: String(page)});

                                            if (sort_by) {
params.set('sort_by', sort_by);
}

                                            if (sort_dir) {
params.set('sort_dir', sort_dir);
}

                                            if (currentPerPage !== 15) {
params.set('per_page', String(currentPerPage));
}

                                            return `${appRoutes.search.url()}?${params.toString()}`;
                                        }}
                                    />
                                </div>
                            </>
                        )}
                    </div>
                </main>

                <Footer />
            </div>
        </>
    );
}
