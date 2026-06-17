import {Head, usePage} from '@inertiajs/react';
import {User, Mail, Phone, Calendar, ShieldCheck} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import type {Auth, User as UserType} from '@/types/auth';

const statusLabels: Record<string, string> = {
    active: 'Активен',
    inactive: 'Неактивен',
    blocked: 'Заблокирован',
};

function formatDate(dateStr: string | null): string {
    if (!dateStr) {
return '—';
}

    return new Date(dateStr).toLocaleDateString('ru-RU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

function ProfileField({icon, label, value}: { icon: React.ReactNode; label: string; value: string | null }) {
    return (
        <div className="flex items-center gap-3 py-3 border-b border-ts-bg-gray last:border-0">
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

export default function Profile() {
    const {auth, name} = usePage<{auth: Auth; name: string}>().props;
    const user: UserType = auth.user;
    const fullName = [user.lastname, user.name, user.patronymic].filter(Boolean).join(' ');

    return (
        <>
            <Head title="Личный кабинет">
                <meta name="robots" content="noindex, follow"/>
                <meta name="description" content={`Личный кабинет клиента ${name}. Управление заказами, просмотр истории покупок, контактные данные и настройки профиля.`}/>
                <meta property="og:title" content={`Личный кабинет — ${name}`}/>
                <meta property="og:description" content={`Управление заказами и профилем в оптовом гипермаркете автозапчастей ${name}.`}/>
                <meta property="og:type" content="website"/>
            </Head>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4 py-10">
                    <div className="max-w-2xl mx-auto">
                        <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 mb-6">
                            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-ts-bg-gray">
                                <div className="w-16 h-16 rounded-full bg-ts-brand-blue/10 flex items-center justify-center shrink-0">
                                    <User className="w-8 h-8 text-ts-brand-blue"/>
                                </div>
                                <div className="min-w-0">
                                    <h1 className="text-2xl font-semibold text-ts-text-primary truncate">
                                        {fullName || user.name}
                                    </h1>
                                    <p className="text-sm text-ts-text-secondary">
                                        {user.email}
                                    </p>
                                </div>
                            </div>

                            <div className="divide-y divide-ts-bg-gray">
                                <ProfileField
                                    icon={<Mail className="w-4 h-4 text-ts-brand-blue"/>}
                                    label="Email"
                                    value={user.email}
                                />
                                <ProfileField
                                    icon={<Phone className="w-4 h-4 text-ts-brand-blue"/>}
                                    label="Телефон"
                                    value={user.phone}
                                />
                                <ProfileField
                                    icon={<ShieldCheck className="w-4 h-4 text-ts-brand-blue"/>}
                                    label="Статус"
                                    value={statusLabels[user.status] ?? user.status}
                                />
                                <ProfileField
                                    icon={<Calendar className="w-4 h-4 text-ts-brand-blue"/>}
                                    label="Дата регистрации"
                                    value={formatDate(user.created_at)}
                                />
                            </div>
                        </div>
                    </div>
                </main>

                <Footer/>
            </div>
        </>
    );
}
