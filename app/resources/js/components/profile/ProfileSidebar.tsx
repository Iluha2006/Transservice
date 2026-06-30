import {Link} from '@inertiajs/react';
import type {LucideIcon} from 'lucide-react';
import {User, Package, FileText} from 'lucide-react';
import {appRoutes} from '@/lib/app-routes';
import {cn} from '@/lib/utils';

interface Tab {
    label: string;
    href: string;
    icon: LucideIcon;
}

const tabs: Tab[] = [
    {label: 'Профиль', href: appRoutes.profile.url(), icon: User},
    {label: 'Заказы', href: appRoutes.profileOrders.url('active'), icon: Package},
    {label: 'Акт сверки', href: appRoutes.profileReconciliation.url(), icon: FileText},
];

interface ProfileSidebarProps {
    activePath: string;
}

export function ProfileSidebar({activePath}: ProfileSidebarProps) {
    const ordersBase = appRoutes.profileOrders.url();

    return (
        <aside className="lg:w-64 shrink-0">
            <nav className="bg-white rounded-lg shadow-sm overflow-hidden">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = tab.href === activePath
                        || (tab.href.startsWith(ordersBase) && activePath.startsWith(ordersBase));

                    return (
                        <Link
                            key={tab.label}
                            href={tab.href}
                            className={cn(
                                'flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors border-l-2',
                                isActive
                                    ? 'bg-ts-brand-blue/5 text-ts-brand-blue border-l-ts-brand-blue'
                                    : 'text-ts-text-primary border-l-transparent hover:bg-ts-bg-gray hover:border-l-ts-border-input',
                            )}
                        >
                            <Icon className="w-4 h-4 shrink-0"/>
                            {tab.label}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
