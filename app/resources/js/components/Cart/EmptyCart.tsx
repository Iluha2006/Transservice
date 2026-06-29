import { Link } from '@inertiajs/react';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { appRoutes } from '@/lib/app-routes';

export const EmptyCart = () => {
    return (
        <div className="flex flex-col items-center justify-center py-12 md:py-20 bg-white rounded-2xl shadow-sm">
            <div className="relative">
                <div className="absolute inset-0 bg-ts-brand-blue/[0.08] rounded-full blur-2xl opacity-30 animate-pulse"></div>
                <ShoppingCart className="w-24 h-24 text-ts-text-secondary/50 mb-6 relative z-10" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-ts-text-primary mb-3 text-center">
                Ваша корзина пуста
            </h2>
            <p className="text-ts-text-secondary mb-8 text-center max-w-md px-4">
                Добавьте товары из каталога, чтобы оформить заказ. У нас есть множество качественных запчастей.
            </p>
            <Link
                href={appRoutes.products.url()}
                className="group inline-flex items-center gap-2 px-8 py-4 text-white rounded-xl transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 bg-ts-brand-blue"
            >
                Перейти в каталог
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
        </div>
    );
};
