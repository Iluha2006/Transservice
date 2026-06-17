import {Head, Link, usePage} from '@inertiajs/react';
import {AlertCircle, Eye} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {Pagination} from '@/components/search/Pagination';
import {appRoutes} from '@/lib/app-routes';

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
    products?: SearchResult | null;
}

function SkeletonRow() {
    return (
        <div
            className="flex items-center gap-4 bg-white p-4 rounded-md border border-ts-border-input motion-safe:animate-pulse">
            <div className="w-10 h-10 bg-ts-bg-gray rounded shrink-0"/>
            <div className="flex-1 space-y-2">
                <div className="h-4 bg-ts-bg-gray rounded w-3/4"/>
                <div className="h-3 bg-ts-bg-gray rounded w-1/2"/>
            </div>
            <div className="h-4 bg-ts-bg-gray rounded w-20"/>
            <div className="h-6 bg-ts-bg-gray rounded w-24"/>
        </div>
    );
}

function formatPrice(price: number | null): string {
    if (price === null) {
        return '—';
    }

    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        minimumFractionDigits: 2,
    }).format(price);
}

export default function SearchResults({query, products}: Props) {
    const {name} = usePage<{name: string}>().props;
    const isLoading = !products;

    return (
        <>
            <Head title={`Поиск: ${query}`}>
                <meta name="description" content={`Поиск автозапчастей по запросу «${query}» в каталоге ${name}. Оригинальные детали для коммерческого транспорта: грузовые, автобусы, спецтехника. Более 5000 позиций.`}/>
                <meta property="og:title" content={`Поиск: ${query} — ${name}`}/>
                <meta property="og:description" content={`Результаты поиска автозапчастей по запросу «${query}». Каталог оригинальных деталей для коммерческого транспорта.`}/>
                <meta property="og:type" content="website"/>
                <link rel="canonical" href={appRoutes.search.url() + '?q=' + encodeURIComponent(query)}/>
            </Head>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header query={query}/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4 max-w-full">
                    <div className="py-6 md:py-10">
                        <h1 className="text-2xl md:text-3xl font-semibold text-ts-text-primary mb-2">
                            Поиск
                        </h1>

                        {isLoading ? (
                            <div className="space-y-3">
                                <div className="h-4 bg-ts-bg-gray rounded w-48 motion-safe:animate-pulse"/>
                                <SkeletonRow/>
                                <SkeletonRow/>
                                <SkeletonRow/>
                                <SkeletonRow/>
                                <SkeletonRow/>
                            </div>
                        ) : products.items.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-16 text-center">
                                <AlertCircle className="w-12 h-12 text-ts-text-secondary mb-4"/>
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

                                <div className="overflow-x-auto">
                                    <table
                                        className="w-full bg-white rounded-md shadow-sm border border-ts-border-input">
                                        <thead>
                                        <tr className="bg-ts-bg-gray text-ts-text-primary text-sm font-medium">
                                            <th className="px-4 py-3 text-left">Наименование</th>
                                            <th className="px-4 py-3 text-left">Артикул</th>
                                            <th className="px-4 py-3 text-left">Бренд</th>
                                            <th className="px-4 py-3 text-left">Категория</th>
                                            <th className="px-4 py-3 text-right">Цена</th>
                                            <th className="px-4 py-3 text-center">Наличие</th>
                                            <th className="px-4 py-3 text-center"></th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        {products.items.map((product) => (
                                            <tr
                                                key={product.id}
                                                className="border-t border-ts-border-input text-sm text-ts-text-primary hover:bg-ts-brand-blue/[0.08] transition-colors"
                                            >
                                                <td className="px-4 py-3">
                                                    <Link href={`/products/${product.id}`}
                                                          className="font-medium leading-tight text-ts-text-primary hover:text-ts-brand-blue transition-colors">
                                                        {product.name}
                                                    </Link>
                                                    {product.barcode && (
                                                        <p className="text-xs text-ts-text-secondary mt-0.5">
                                                            Штрихкод: {product.barcode}
                                                        </p>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 font-mono text-xs whitespace-nowrap">
                                                    {product.code ?? '—'}
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap">
                                                    {product.brand ?? '—'}
                                                </td>
                                                <td className="px-4 py-3 text-ts-text-secondary">
                                                    {product.category ?? '—'}
                                                </td>
                                                <td className="px-4 py-3 text-right whitespace-nowrap">
                                                        <span className="font-semibold text-base">
                                                            {formatPrice(product.min_price)}
                                                        </span>
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    {product.in_stock ? (
                                                        <span
                                                            className="inline-flex items-center gap-1 text-green-700 bg-green-100 px-2.5 py-1 rounded-md text-xs font-medium">
                                                                <span
                                                                    className="w-1.5 h-1.5 bg-green-600 rounded-full"/>
                                                                В наличии
                                                            </span>
                                                    ) : (
                                                        <span
                                                            className="inline-flex items-center gap-1 text-ts-text-secondary bg-ts-bg-gray px-2.5 py-1 rounded-md text-xs font-medium">
                                                                <span
                                                                    className="w-1.5 h-1.5 bg-ts-text-secondary rounded-full"/>
                                                                Под заказ
                                                            </span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    <Link href={`/products/${product.id}`}
                                                          className="inline-flex items-center justify-center w-9 h-9 rounded-md text-ts-text-secondary hover:text-ts-brand-blue hover:bg-ts-brand-blue/10 transition-colors"
                                                          title="Подробнее">
                                                        <Eye className="w-4 h-4"/>
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="mt-6">
                                    <Pagination
                                        currentPage={products.pagination.page}
                                        lastPage={Math.max(1, Math.ceil(products.pagination.total / products.pagination.limit))}
                                        getPageHref={(page) => `/search?q=${encodeURIComponent(products.query)}&page=${page}`}
                                    />
                                </div>
                            </>
                        )}
                    </div>
                </main>

                <Footer/>
            </div>
        </>
    );
}
