import { appRoutes } from '@/lib/app-routes';

export const navLinks: readonly { label: string; href: string }[] = [
    { label: "Ассортимент", href: appRoutes.products.url() },
    { label: "Оплата и доставка", href: '#' },
    { label: "Гарантия и возврат", href: '#' },
    { label: "О компании", href: '#' },
    { label: "Контакты", href: '#' },
    { label: "Акции", href: '#' },
    { label: "Новости", href: '#' },
] as const;
