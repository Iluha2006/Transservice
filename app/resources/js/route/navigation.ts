
export const ROUTES = {
    PRODUCTS: '/products',
    CART: '/cart',
    PAYMENT: '/payment-delivery',
    GUARANTEE: '/guarantee',
    ABOUT: '/about',
    CONTACTS: '/contacts',
    PROMOTIONS: '/promotions',
    NEWS: '/news',
} as const;

export type RouteValue = typeof ROUTES[keyof typeof ROUTES];

export interface NavLink {
    label: string;
    href: RouteValue;
}

export const navLinks: readonly NavLink[] = [
    { label: "Ассортимент", href: ROUTES.PRODUCTS },
    { label: "Оплата и доставка", href: ROUTES.PAYMENT },
    { label: "Гарантия и возврат", href: ROUTES.GUARANTEE },
    { label: "О компании", href: ROUTES.ABOUT },
    { label: "Контакты", href: ROUTES.CONTACTS },
     { label: "Корзина", href: ROUTES.CART},
    { label: "Акции", href: ROUTES.PROMOTIONS },
    { label: "Новости", href: ROUTES.NEWS },
] as const;