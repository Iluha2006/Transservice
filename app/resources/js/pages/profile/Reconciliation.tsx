import {Head, usePage} from '@inertiajs/react';
import {FileText} from 'lucide-react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';
import {ProfileSidebar} from '@/components/profile/ProfileSidebar';
import {ReconciliationForm} from '@/components/profile/ReconciliationForm';
import {appRoutes} from '@/lib/app-routes';
import type {ReconciliationProfileData} from '@/types/reconciliation';

export default function ProfileReconciliation() {
    const {profile} = usePage<{profile: ReconciliationProfileData}>().props;

    return (
        <>
            <Head title="Акт сверки"/>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header/>

                <main className="container mx-auto px-2 sm:px-3 lg:px-4 py-10">
                    <h1 className="text-2xl font-semibold text-ts-text-primary mb-6">Личный кабинет</h1>

                    <div className="flex flex-col lg:flex-row gap-6">
                        <ProfileSidebar activePath={appRoutes.profileReconciliation.url()}/>

                        <div className="flex-1 min-w-0">
                            <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
                                <h2 className="text-xl font-semibold text-ts-text-primary mb-6 flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-ts-brand-blue shrink-0"/>
                                    Акт сверки 
                                </h2>

                                <div className="mb-6 p-4 bg-blue-50 rounded-lg text-sm text-ts-text-primary">
                                    Заполните форму для отправки запроса в бухгалтерию.
                                    Акт сверки будет сформирован и отправлен на указанный email.
                                </div>

                                <ReconciliationForm profile={profile}/>
                            </div>
                        </div>
                    </div>
                </main>

                <Footer/>
            </div>
        </>
    );
}
