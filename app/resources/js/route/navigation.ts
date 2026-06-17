import { appRoutes } from '@/lib/app-routes';

export interface NavLink {
    label: string;
    href: string;
}

export const navLinks: readonly NavLink[] = [
    { label: "Ассортимент", href: appRoutes.products.url() },
    { label: "Оплата и доставка", href: appRoutes.paymentDelivery.url() },
    { label: "Гарантия и возврат", href: appRoutes.warrantyReturns.url() },
    { label: "О компании", href: appRoutes.about.url() },
    { label: "Контакты", href: appRoutes.contacts.url() },
    { label: "Акции", href: '#' },
    { label: "Новости", href: '#' },
] as const;
