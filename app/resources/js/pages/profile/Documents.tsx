import {Head, Link} from '@inertiajs/react';
import {User, Package, FileText} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {appRoutes} from '@/lib/app-routes';
import {cn} from '@/lib/utils';

const tabs = [
    {label: 'Профиль', href: appRoutes.profile.url(), icon: User},
    {label: 'Заказы', href: appRoutes.profileOrders.url('active'), icon: Package},
    {label: 'Документы', href: appRoutes.profileDocuments.url(), icon: FileText},
];

export default function ProfileDocuments() {
    return (
        <>
            <Head title="Мои документы" />
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header />

                <main className="container mx-auto px-2 sm:px-3 lg:px-4 py-10">
                    <h1 className="text-2xl font-semibold text-ts-text-primary mb-6">Личный кабинет</h1>

                    <div className="flex flex-col lg:flex-row gap-6">
                        <aside className="lg:w-64 shrink-0">
                            <nav className="bg-white rounded-lg shadow-sm overflow-hidden">
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    const isActive = tab.href === appRoutes.profileDocuments.url();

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
                                            <Icon className="w-4 h-4 shrink-0" />
                                            {tab.label}
                                        </Link>
                                    );
                                })}
                            </nav>
                        </aside>

                        <div className="flex-1 min-w-0">
                            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                                <FileText className="w-12 h-12 text-ts-text-secondary mx-auto mb-4" />
                                <p className="text-ts-text-secondary text-sm">
                                    У вас пока нет документов.
                                </p>
                            </div>
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
        </>
    );
}
