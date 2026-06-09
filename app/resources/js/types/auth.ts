export type User = {
    id: number;
    uuid: string;
    name: string;
    lastname: string | null;
    patronymic: string | null;
    email: string;
    phone: string | null;
    status: string;
    avatar?: string;
    email_verified_at: string | null;
    phone_verified_at: string | null;
    two_factor_enabled?: boolean;
    last_login_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    user: User;
};
