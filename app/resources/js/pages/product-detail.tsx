import {Head} from '@inertiajs/react';
import {
    ChevronRight, ShoppingCart, Package,
    Copy, Check, PackageOpen,
} from 'lucide-react';
import {useState} from 'react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {OffersTable} from '@/components/product/OffersTable';
import {TechSpecs} from '@/components/product/TechSpecs';
import {useAddToCart} from '@/hooks/useAddToCart';
import {appRoutes} from '@/lib/app-routes';
import type {
    ProductDetail, Recommendation,
    ProductComponent,
} from '@/types/product';
import {formatPrice, stockLabel} from '@/utils/format';

interface Props {
    product: ProductDetail;
}

function Breadcrumbs({name}: { name: string }) {
    const crumbs: { label: string; href?: string }[] = [
        {label: 'Главная', href: appRoutes.home.url()},
        {label: 'Ассортимент', href: appRoutes.products.url()},
        {label: name},
    ];

    return (
        <nav className="flex items-center gap-1 text-xs py-3" aria-label="Хлебные крошки">
            {crumbs.map((crumb, i) => (
                <span key={`${crumb.label}-${i}`} className="flex items-center gap-1">
                    {i > 0 && <ChevronRight className="w-3 h-3 text-ts-text-secondary shrink-0"/>}
                    {crumb.href
                        ? <a href={crumb.href} className="text-ts-brand-blue hover:underline">{crumb.label}</a>
                        : <span className="text-ts-text-secondary">{crumb.label}</span>
                    }
                </span>
            ))}
        </nav>
    );
}

function ProductCard({product}: { product: ProductDetail }) {
    const [copied, setCopied] = useState(false);
    const [qty, setQty] = useState(1);
    const [addedToCart, setAddedToCart] = useState(false);
    const {addToCart} = useAddToCart();

    const handleCopy = () => {
        if (!product.article) {
            return;
        }

        navigator.clipboard.writeText(product.article).catch(() => {
        });
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleAddToCart = () => {
        const offerId = product.offers?.[0]?.id;

        if (!offerId) {
            return;
        }

        addToCart(offerId, qty, () => {
            setAddedToCart(true);
            setTimeout(() => setAddedToCart(false), 2500);
        });
    };

    const priceTypes = product.offers.reduce<Map<string, { name: string; price: number }>>((acc, o) => {
        if (o.price_type) {
            const existing = acc.get(o.price_type.id);

            if (!existing || o.price < existing.price) {
                acc.set(o.price_type.id, {name: o.price_type.name, price: o.price});
            }
        }

        return acc;
    }, new Map());
    const otherPriceTypes = [...priceTypes.entries()].filter(([, pt]) => pt.price !== product.price);

    return (
        <section className="bg-white rounded-lg shadow-sm border border-ts-border-input mb-8">
            <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

                    <div className="lg:col-span-3 flex flex-col gap-4">
                        <div className="space-y-2 text-sm">
                            {product.category_name && (
                                <div className="flex items-center gap-2">
                                    <span className="text-ts-text-secondary w-28 shrink-0">Категория:</span>
                                    <span className="text-ts-text-primary">{product.category_name}</span>
                                </div>
                            )}
                            {product.brand && (
                                <div className="flex items-center gap-2">
                                    <span className="text-ts-text-secondary w-28 shrink-0">Производитель:</span>
                                    <span className="font-semibold text-ts-text-primary">{product.brand}</span>
                                </div>
                            )}
                            {product.article && (
                                <div className="flex items-center gap-2">
                                    <span className="text-ts-text-secondary w-28 shrink-0">Артикул:</span>
                                    <code className="font-mono font-semibold text-ts-brand-blue">{product.article}</code>
                                    <button
                                        onClick={handleCopy}
                                        className="ml-1 p-1 rounded hover:bg-ts-bg-gray transition-colors text-ts-text-secondary hover:text-ts-brand-blue"
                                        title="Скопировать артикул"
                                    >
                                        {copied ? <Check className="w-3.5 h-3.5 text-ts-brand-blue"/> :
                                            <Copy className="w-3.5 h-3.5"/>}
                                    </button>
                                </div>
                            )}
                            {product.oem_numbers && (
                                <div className="flex items-center gap-2">
                                    <span className="text-ts-text-secondary w-28 shrink-0">OEM:</span>
                                    <span className="font-mono text-xs text-ts-text-secondary">{product.oem_numbers}</span>
                                </div>
                            )}
                            {product.country && (
                                <div className="flex items-center gap-2">
                                    <span className="text-ts-text-secondary w-28 shrink-0">Страна:</span>
                                    <span className="text-ts-text-primary">{product.country}</span>
                                </div>
                            )}
                            {product.weight != null && (
                                <div className="flex items-center gap-2">
                                    <span className="text-ts-text-secondary w-28 shrink-0">Вес:</span>
                                    <span className="text-ts-text-primary">{product.weight} кг{product.unit_short_name ? ` / ${product.unit_short_name}` : ''}</span>
                                </div>
                            )}
                            {product.dimensions_length != null && product.dimensions_width != null && product.dimensions_height != null && (
                                <div className="flex items-center gap-2">
                                    <span className="text-ts-text-secondary w-28 shrink-0">Габариты:</span>
                                    <span className="text-ts-text-primary">{product.dimensions_length} × {product.dimensions_width} × {product.dimensions_height} см</span>
                                </div>
                            )}
                            {product.tax_rate != null && (
                                <div className="flex items-center gap-2">
                                    <span className="text-ts-text-secondary w-28 shrink-0">НДС:</span>
                                    <span className="text-ts-text-primary">{product.tax_rate}%</span>
                                </div>
                            )}
                            {product.custom_attributes.map((attr) => (
                                <div key={attr.key} className="flex items-center gap-2">
                                    <span className="text-ts-text-secondary w-28 shrink-0">{attr.key}:</span>
                                    <span className="text-ts-text-primary">{attr.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-2 flex flex-col gap-4">
                        <div className="bg-ts-bg-gray rounded-lg p-4">
                            {product.price != null ? (
                                <>
                                    <div className="mb-3">
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-3xl font-bold text-ts-text-primary">{formatPrice(product.price)}</span>
                                        </div>
                                        {product.original_price != null && product.discount_percent != null && (
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <span className="text-sm line-through text-ts-text-secondary">{formatPrice(product.original_price)}</span>
                                                <span className="text-xs font-semibold text-white px-1.5 py-0.5 rounded bg-ts-brand-red">
                                                    &minus;{product.discount_percent}%
                                                </span>
                                            </div>
                                        )}
                                        {otherPriceTypes.length > 0 && (
                                            <div className="mt-2 space-y-0.5">
                                                {otherPriceTypes.map(([id, pt]) => (
                                                    <div key={id} className="flex items-center gap-2 text-xs text-ts-text-secondary">
                                                        <span>{pt.name}:</span>
                                                        <span className="font-medium text-ts-text-primary">{formatPrice(pt.price)}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2 mb-4">
                                        <div className="flex items-center gap-2 text-sm">
                                            <Package className="w-4 h-4 text-ts-brand-blue shrink-0"/>
                                            <span className="text-green-700 font-medium">
                                                {product.in_stock ? `В наличии: ${stockLabel(product.stock_quantity)}` : 'Нет в наличии'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="flex items-center border border-ts-border-input rounded-lg overflow-hidden">
                                            <button
                                                className="px-3 py-2 text-ts-text-secondary hover:bg-ts-bg-gray transition-colors font-semibold text-lg leading-none"
                                                onClick={() => setQty(Math.max(1, qty - 1))}>&minus;</button>
                                            <span className="px-4 py-2 text-sm font-semibold text-ts-text-primary min-w-[2.5rem] text-center">{qty}</span>
                                            <button
                                                className="px-3 py-2 text-ts-text-secondary hover:bg-ts-bg-gray transition-colors font-semibold text-lg leading-none"
                                                onClick={() => setQty(qty + 1)}>+
                                            </button>
                                        </div>
                                        <button onClick={handleAddToCart}
                                                className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white rounded-lg transition-colors ${addedToCart ? 'bg-green-600' : 'bg-ts-brand-red'}`}>
                                            {addedToCart
                                                ? <><Check className="w-4 h-4"/> Добавлено</>
                                                : <><ShoppingCart className="w-4 h-4"/> В корзину</>
                                            }
                                        </button>
                                    </div>

                                    <a href="#offers"
                                       className="block text-center text-sm text-ts-brand-blue hover:underline font-medium">
                                        Все предложения ({product.offers_total}) &rarr;
                                    </a>
                                </>
                            ) : (
                                <p className="text-sm text-ts-text-secondary text-center py-4">Цена по запросу</p>
                            )}
                        </div>


                    </div>
                </div>
            </div>
        </section>
    );
}

function ComponentsBlock({components}: { components: ProductComponent[] }) {
    if (components.length === 0) {
        return null;
    }

    return (
        <section className="mb-10 bg-white rounded-lg border border-ts-border-input overflow-hidden">
            <div className="px-6 py-4 bg-ts-brand-blue">
                <h2 className="text-base font-semibold flex items-center gap-2">
                    <PackageOpen className="w-4 h-4"/> Состав комплекта
                </h2>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                    <tr className="bg-ts-bg-gray">
                        <th className="px-6 py-3 text-left text-xs font-semibold text-ts-text-secondary uppercase">Деталь</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-ts-text-secondary uppercase">Артикул</th>
                        <th className="px-6 py-3 text-right text-xs font-semibold text-ts-text-secondary uppercase">Кол-во</th>
                    </tr>
                    </thead>
                    <tbody>
                    {components.map((c) => (
                        <tr key={c.id} className="border-t border-ts-border-input">
                            <td className="px-6 py-3 text-ts-text-primary font-medium">{c.name}</td>
                            <td className="px-6 py-3 font-mono text-xs text-ts-text-secondary">{c.article ?? '\u2014'}</td>
                            <td className="px-6 py-3 text-right text-ts-text-primary">{c.quantity} шт</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

function Recommendations({items}: { items: Recommendation[] }) {
    const {addToCart} = useAddToCart();

    if (items.length === 0) {
        return null;
    }

    const handleAddToCart = (e: React.MouseEvent, item: Recommendation) => {
        e.preventDefault();

        if (item.offer_id) {
            addToCart(item.offer_id, 1);
        }
    };

    return (
        <section className="mb-10">
            <h2 className="text-xl font-semibold text-ts-text-primary mb-4">Рекомендуем также купить</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {items.map((item) => (
                    <a key={item.id} href={`/products/${item.id}`}
                       className="group bg-white border border-ts-border-input rounded-lg overflow-hidden hover:border-ts-brand-blue hover:shadow-md transition-all flex flex-col">
                        <div className="h-36 overflow-hidden bg-ts-bg-gray">
                            {item.image ? (
                                <img src={item.image} alt={item.name}
                                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <Package className="w-10 h-10 text-ts-border-input"/>
                                </div>
                            )}
                        </div>
                        <div className="p-3 flex flex-col flex-1">
                            {item.brand &&
                                <p className="text-xs font-semibold mb-0.5 text-ts-brand-blue">{item.brand}</p>}
                            {item.article && <p className="text-xs font-mono text-ts-text-secondary mb-1">{item.article}</p>}
                            <p className="text-xs text-ts-text-primary mb-3 flex-1 leading-relaxed">{item.name}</p>
                            <div className="flex items-center justify-between mt-auto">
                                <span className="font-bold text-sm text-ts-text-primary">{formatPrice(item.price)}</span>
                                <button className="p-1.5 rounded text-white transition-colors bg-ts-brand-blue"
                                        onClick={(e) => handleAddToCart(e, item)}>
                                    <ShoppingCart className="w-3.5 h-3.5"/>
                                </button>
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}

export default function ProductDetailPage({product}: Props) {
    
    return (
        <>
            <Head title={product.name}>
                <meta name="description" content={`${product.name} ${product.article ? ` (арт. ${product.article})` : ''} — цена, наличие, характеристики, доставка по России, самовывоз бесплатно.`}/>
                <meta property="og:title" content={product.name}/>
                <meta property="og:description" content={`${product.name} — цена, наличие на складе, технические характеристики.`}/>
                <meta property="og:type" content="product"/>
                <link rel="canonical" href={appRoutes.productShow.url(product.id)}/>
                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Product',
                        name: product.name,
                        ...(product.article && {sku: product.article}),
                        ...(product.brand && {brand: { '@type': 'Brand', name: product.brand }}),
                        ...(product.price != null && {
                            offers: {
                                '@type': 'Offer',
                                price: product.price,
                                priceCurrency: 'RUB',
                                availability: product.in_stock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
                            },
                        }),
                    }),
                }}/>
            </Head>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4 py-2 max-w-[1200px]">
                    <Breadcrumbs name={product.name}/>

                    <h1 className="text-xl font-semibold text-ts-text-primary mb-4 leading-snug">
                        {product.name}
                        {product.article && (
                            <span className="ml-2 text-sm font-mono text-ts-text-secondary font-normal">(Арт: {product.article})</span>
                        )}
                    </h1>

                    <ProductCard product={product}/>

                    <ComponentsBlock components={product.components}/>

                    {product.description && (
                        <section className="mb-10 bg-white rounded-lg border border-ts-border-input overflow-hidden">
                            <div className="px-6 py-4 bg-ts-brand-blue">
                                <h2 className="text-base font-semibold text-white">Описание товара</h2>
                            </div>
                            <div className="px-6 py-4 text-sm text-ts-text-primary leading-relaxed whitespace-pre-line">
                                {product.description}
                            </div>
                        </section>
                    )}

                    <TechSpecs specs={product.specs}/>
                    <OffersTable offers={product.offers}/>
                    <Recommendations items={product.recommendations}/>
                </main>

                <Footer/>
            </div>
        </>
    );
}
