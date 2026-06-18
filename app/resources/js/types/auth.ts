export type User = {
    id: string;
    status: {
        value: number;
        label: string;
    };
    name: string;
    lastname?: string | null;
    patronymic?: string | null;
    full_name: string;
    email?: string | null;
    is_email_verified: boolean;
    email_verified_at?: string | null;
    phone?: string | null;
    is_phone_verified: boolean;
    phone_verified_at?: string | null;
};

export type Auth = {
    user?: User | null;
};
