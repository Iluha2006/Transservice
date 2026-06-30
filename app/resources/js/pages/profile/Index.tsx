import {Head, Link, usePage} from '@inertiajs/react';
import {User, Mail, Phone, Building2, Package, FileText} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {appRoutes} from '@/lib/app-routes';
import {cn} from '@/lib/utils';

interface ProfileData {
    name: string;
    lastname: string | null;
    patronymic: string | null;
    email: string;
    phone: string | null;
    counterparty_name: string | null;
    counterparty_inn: string | null;
}

const tabs = [
    {label: 'Профиль', href: appRoutes.profile.url(), icon: User},
    {label: 'Заказы', href: appRoutes.profileOrders.url('active'), icon: Package},
    {label: 'Акт сверки', href: appRoutes.profileReconciliation.url(), icon: FileText},
];

function ProfileField({icon, label, value}: { icon: React.ReactNode; label: string; value: string | null }) {
    return (
        <div className="flex items-center gap-3 py-2.5 border-b border-ts-bg-gray last:border-0">
            <div className="w-8 h-8 rounded-full bg-ts-brand-blue/10 flex items-center justify-center shrink-0">
                {icon}
            </div>
            <div className="min-w-0">
                <p className="text-xs text-ts-text-secondary">{label}</p>
                <p className="text-sm text-ts-text-primary font-medium truncate">{value ?? '—'}</p>
            </div>
        </div>
    );
}

export default function ProfileIndex() {
    const {profile} = usePage<{profile: ProfileData}>().props;
    const fullName = [profile.lastname, profile.name, profile.patronymic].filter(Boolean).join(' ');

    return (
        <>
            <Head title="Личный кабинет" />
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header />

                <main className="container mx-auto px-2 sm:px-3 lg:px-4 py-10">
                    <h1 className="text-2xl font-semibold text-ts-text-primary mb-6">Личный кабинет</h1>

                    <div className="flex flex-col lg:flex-row gap-6">
                        <aside className="lg:w-64 shrink-0">
                            <nav className="bg-white rounded-lg shadow-sm overflow-hidden">
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    const isActive = tab.href === appRoutes.profile.url();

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
                            <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
                                <h2 className="text-2xl font-semibold text-ts-text-primary mb-3 pb-3 border-b border-ts-bg-gray">
                                {fullName || profile.name}
                            </h2>

                                <div className="divide-y divide-ts-bg-gray">
                                    <ProfileField
                                        icon={<Mail className="w-4 h-4 text-ts-brand-blue" />}
                                        label="Email"
                                        value={profile.email}
                                    />
                                    <ProfileField
                                        icon={<Phone className="w-4 h-4 text-ts-brand-blue" />}
                                        label="Телефон"
                                        value={profile.phone}
                                    />
                                    <ProfileField
                                        icon={<Building2 className="w-4 h-4 text-ts-brand-blue" />}
                                        label="Контрагент"
                                        value={profile.counterparty_name}
                                    />
                                    {profile.counterparty_inn && (
                                        <ProfileField
                                            icon={<Building2 className="w-4 h-4 text-ts-brand-blue" />}
                                            label="ИНН"
                                            value={profile.counterparty_inn}
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
        </>
    );
}
