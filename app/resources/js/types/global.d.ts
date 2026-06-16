import type { Auth } from '@/types/auth';
import type { CompanyData } from '@/types/company';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            company: CompanyData;
            auth: Auth;
            cartCount: number;
        };
    }
}
