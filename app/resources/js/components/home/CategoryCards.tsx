import {Link} from '@inertiajs/react';
import {appRoutes} from '@/lib/app-routes';

const categories = [
    {
        title: 'Для магазинов',
        subtitle: 'Оптовые поставки запчастей для розничных магазинов',
        image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&auto=format&fit=crop',
        buttonText: 'Стать партнером',
        href: appRoutes.forShops.url(),
    },
    {
        title: 'Для автопарков',
        subtitle: 'Обслуживание грузового и коммерческого транспорта',
        image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&auto=format&fit=crop',
        buttonText: 'Стать партнером',
        href: appRoutes.forFleets.url(),
    },
    {
        title: 'Для поставщиков',
        subtitle: 'Размещение товаров на нашем складском комплексе',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop',
        buttonText: 'Стать партнером',
        href: appRoutes.forSuppliers.url(),
    },
];

export function CategoryCards() {
    return (
        <section className="bg-white py-6 md:py-10 lg:py-12 mb-10">
            <div className="container mx-auto px-2 sm:px-3 lg:px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {categories.map((cat) => (
                        <Link
                            key={cat.title}
                            href={cat.href}
                            className="relative overflow-hidden shadow-md group rounded-md min-w-0 block"
                        >
                            <img
                                src={cat.image}
                                alt={cat.title}
                                className="w-full h-44 sm:h-52 md:h-64 object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105"
                            />
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-ts-brand-blue/75 via-ts-brand-blue/30 to-transparent"/>
                            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                                <h3 className="text-white text-lg md:text-xl font-bold mb-1">{cat.title}</h3>
                                <p className="text-white/80 text-xs mb-4">{cat.subtitle}</p>
                                <span
                                    className="inline-block px-5 py-2 text-sm font-semibold text-white bg-ts-brand-red transition-opacity hover:opacity-90 rounded-md"
                                >
                                    {cat.buttonText}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
