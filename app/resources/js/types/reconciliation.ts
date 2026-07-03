export interface ReconciliationProfileData {
    name: string;
    lastname: string | null;
    patronymic: string | null;
    email: string;
    phone: string | null;
    counterparty_name: string | null;
    counterparty_inn: string | null;
    counterparty_kpp: string | null;
    counterparty_ogrn: string | null;
}

export interface ReconciliationFormData {
    date_from: string;
    date_to: string;
    email: string;
    phone: string | null;
}
