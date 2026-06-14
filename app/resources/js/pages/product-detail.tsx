import {Head} from '@inertiajs/react';
import {
    ChevronRight, ShoppingCart, Truck, Package,
    Copy, Check,
    AlertCircle,
} from 'lucide-react';
import {useState} from 'react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {OffersTable} from '@/components/product/OffersTable';
import {TechSpecs} from '@/components/product/TechSpecs';
import {cartApi} from '@/services/cartApi';
import type {ProductDetail, Recommendation} from '@/types/product';
import {formatPrice, stockLabel} from '@/utils/format';

interface Props {
    product: ProductDetail;
}

function Breadcrumbs({name}: { name: string }) {
    const crumbs = ['Главная', 'Ассортимент', name];

    return (
        <nav className="flex items-center gap-1 text-xs py-3" aria-label="Хлебные крошки">
            {crumbs.map((crumb, i) => (
                <span key={`${crumb}-${i}`} className="flex items-center gap-1">
                    {i > 0 && <ChevronRight className="w-3 h-3 text-gray-400 shrink-0"/>}
                    {i < crumbs.length - 1
                        ? <a href="#" className="text-[#1A4F7E] hover:underline">{crumb}</a>
                        : <span className="text-[#6B7C93]">{crumb}</span>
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
        const offerId = (product.offers?.[0] as Record<string, string> | undefined)?.id;

        if (!offerId)  {
                return
            }

        cartApi.add(offerId, qty);

        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 2500);
    };

    return (
        <section className="bg-white rounded-lg shadow-sm border border-[#D0D5DD] mb-8">
            <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

                    <div className="lg:col-span-3 flex flex-col gap-4">
                        <div className="space-y-2 text-sm">
                            {product.brand && (
                                <div className="flex items-center gap-2">
                                    <span className="text-[#6B7C93] w-28 shrink-0">Производитель:</span>
                                    <span className="font-semibold text-[#2C3E50]">{product.brand}</span>
                                </div>
                            )}
                            {product.article && (
                                <div className="flex items-center gap-2">
                                    <span className="text-[#6B7C93] w-28 shrink-0">Артикул:</span>
                                    <code className="font-mono font-semibold text-[#1A4F7E]">{product.article}</code>
                                    <button
                                        onClick={handleCopy}
                                        className="ml-1 p-1 rounded hover:bg-[#F5F7F9] transition-colors text-[#6B7C93] hover:text-[#1A4F7E]"
                                        title="Скопировать артикул"
                                    >
                                        {copied ? <Check className="w-3.5 h-3.5 text-green-600"/> :
                                            <Copy className="w-3.5 h-3.5"/>}
                                    </button>
                                </div>
                            )}
                            {product.oem_numbers && (
                                <div className="flex items-center gap-2">
                                    <span className="text-[#6B7C93] w-28 shrink-0">OEM:</span>
                                    <span className="font-mono text-xs text-[#6B7C93]">{product.oem_numbers}</span>
                                </div>
                            )}
                            {product.country && (
                                <div className="flex items-center gap-2">
                                    <span className="text-[#6B7C93] w-28 shrink-0">Страна:</span>
                                    <span className="text-[#2C3E50]">{product.country}</span>
                                </div>
                            )}
                            {product.weight != null && (
                                <div className="flex items-center gap-2">
                                    <span className="text-[#6B7C93] w-28 shrink-0">Вес:</span>
                                    <span className="text-[#2C3E50]">{product.weight} кг</span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="lg:col-span-2 flex flex-col gap-4">
                        <div className="bg-[#F5F7F9] rounded-lg p-4">
                            {product.price != null ? (
                                <>
                                    <div className="mb-3">
                                        <div className="flex items-baseline gap-2">
                                            <span
                                                className="text-3xl font-bold text-[#2C3E50]">{formatPrice(product.price)}</span>
                                        </div>
                                        {product.original_price != null && product.discount_percent != null && (
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <span
                                                    className="text-sm line-through text-[#6B7C93]">{formatPrice(product.original_price)}</span>
                                                <span className="text-xs font-semibold text-white px-1.5 py-0.5 rounded"
                                                      style={{backgroundColor: '#E31E24'}}>
                                                    &minus;{product.discount_percent}%
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2 mb-4">
                                        <div className="flex items-center gap-2 text-sm">
                                            <Package className="w-4 h-4 text-green-600 shrink-0"/>
                                            <span className="text-green-700 font-medium">
                                                {product.in_stock ? `В наличии: ${stockLabel(product.stock_quantity)}` : 'Нет в наличии'}
                                            </span>
                                        </div>
                                        {product.in_stock && (
                                            <div className="flex items-center gap-2 text-sm">
                                                <Truck className="w-4 h-4 text-[#1A4F7E] shrink-0"/>
                                                <span className="text-[#6B7C93]">Доставка: <strong
                                                    className="text-[#2C3E50]">завтра</strong></span>
                                            </div>
                                        )}
                                        <div className="flex items-center gap-2 text-xs text-[#6B7C93]">
                                            <AlertCircle className="w-3.5 h-3.5 shrink-0"/>
                                            Самовывоз бесплатно
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 mb-3">
                                        <div
                                            className="flex items-center border border-[#D0D5DD] rounded-lg overflow-hidden">
                                            <button
                                                className="px-3 py-2 text-[#6B7C93] hover:bg-[#F5F7F9] transition-colors font-semibold text-lg leading-none"
                                                onClick={() => setQty(Math.max(1, qty - 1))}>&minus;</button>
                                            <span
                                                className="px-4 py-2 text-sm font-semibold text-[#2C3E50] min-w-[2.5rem] text-center">{qty}</span>
                                            <button
                                                className="px-3 py-2 text-[#6B7C93] hover:bg-[#F5F7F9] transition-colors font-semibold text-lg leading-none"
                                                onClick={() => setQty(qty + 1)}>+
                                            </button>
                                        </div>
                                        <button onClick={handleAddToCart}
                                                className="flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white rounded-lg transition-colors"
                                                style={{backgroundColor: addedToCart ? '#16a34a' : '#E31E24'}}>
                                            {addedToCart
                                                ? <><Check className="w-4 h-4"/> Добавлено</>
                                                : <><ShoppingCart className="w-4 h-4"/> В корзину</>
                                            }
                                        </button>
                                    </div>

                                    <a href="#offers"
                                       className="block text-center text-sm text-[#1A4F7E] hover:underline font-medium">
                                        Все предложения ({product.offers_total}) &rarr;
                                    </a>
                                </>
                            ) : (
                                <p className="text-sm text-[#6B7C93] text-center py-4">Цена по запросу</p>
                            )}
                        </div>


                    </div>
                </div>
            </div>
        </section>
    );
}

function Recommendations({items}: { items: Recommendation[] }) {
    if (items.length === 0) {
        return null;
    }

    const handleAddToCart = (e: React.MouseEvent, item: Recommendation) => {
        e.preventDefault();
        if (item.offer_id) {
            cartApi.add(item.offer_id, 1);
        }
    };

    return (
        <section className="mb-10">
            <h2 className="text-xl font-semibold text-[#2C3E50] mb-4">Рекомендуем также купить</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {items.map((item) => (
                    <a key={item.id} href={`/products/${item.id}`}
                       className="group bg-white border border-[#D0D5DD] rounded-lg overflow-hidden hover:border-[#1A4F7E] hover:shadow-md transition-all flex flex-col">
                        <div className="h-36 overflow-hidden bg-[#F5F7F9]">
                            {item.image ? (
                                <img src={item.image} alt={item.name}
                                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <Package className="w-10 h-10 text-[#D0D5DD]"/>
                                </div>
                            )}
                        </div>
                        <div className="p-3 flex flex-col flex-1">
                            {item.brand &&
                                <p className="text-xs font-semibold mb-0.5" style={{color: '#1A4F7E'}}>{item.brand}</p>}
                            {item.article && <p className="text-xs font-mono text-[#6B7C93] mb-1">{item.article}</p>}
                            <p className="text-xs text-[#2C3E50] mb-3 flex-1 leading-relaxed">{item.name}</p>
                            <div className="flex items-center justify-between mt-auto">
                                <span className="font-bold text-sm text-[#2C3E50]">{formatPrice(item.price)}</span>
                                <button className="p-1.5 rounded text-white transition-colors"
                                        style={{backgroundColor: '#1A4F7E'}}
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
            <Head title={`${product.name} — ТРАНССЕРВИС`}/>
            <div className="min-h-screen bg-[#F5F7F9] overflow-x-hidden max-w-full">
                <Header/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4 py-2 max-w-[1200px]">
                    <Breadcrumbs name={product.name}/>

                    <h1 className="text-xl font-semibold text-[#2C3E50] mb-4 leading-snug">
                        {product.name}
                        {product.article && (
                            <span
                                className="ml-2 text-sm font-mono text-[#6B7C93] font-normal">(Арт: {product.article})</span>
                        )}
                    </h1>

                    <ProductCard product={product}/>
                    <TechSpecs specs={product.specs}/>
                    <OffersTable offers={product.offers}/>
                    <Recommendations items={product.recommendations}/>
                </main>

                <Footer/>
            </div>
        </>
    );
}
