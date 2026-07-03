import {Calendar, Phone, Mail, X} from 'lucide-react';
import type {LucideIcon} from 'lucide-react';
import {useState, useRef, useEffect} from 'react';
import InputError from '@/components/input-error';
import PhoneInput from '@/components/phone-input';
import {useReconciliationForm} from '@/hooks/useReconciliationForm';
import type {ReconciliationProfileData} from '@/types/reconciliation';

interface ReconciliationFormProps {
    profile: ReconciliationProfileData;
}

function InputField({icon: Icon, label, error, ...props}: {
    icon: LucideIcon;
    label: string;
    error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <div>
            <label className="block text-sm font-medium text-ts-text-primary mb-1.5">
                {label}{props.required && <span className="text-ts-brand-red ml-0.5">*</span>}
            </label>
            <div className="relative">
                <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none"/>
                <input
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-ts-border-input rounded-md bg-white text-ts-text-primary focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    {...props}
                />
            </div>
            <InputError message={error} className="mt-1.5"/>
        </div>
    );
}

function CounterpartyInfo({name, inn, kpp, ogrn}: {
    name: string;
    inn: string | null;
    kpp: string | null;
    ogrn: string | null;
}) {
    return (
        <div className="bg-gray-50 rounded-lg p-4 text-sm text-ts-text-secondary space-y-1">
            <p><span className="font-medium text-ts-text-primary">Контрагент:</span> {name}</p>
            {inn && <p><span className="font-medium text-ts-text-primary">ИНН:</span> {inn}</p>}
            {kpp && <p><span className="font-medium text-ts-text-primary">КПП:</span> {kpp}</p>}
            {ogrn && <p><span className="font-medium text-ts-text-primary">ОГРН:</span> {ogrn}</p>}
        </div>
    );
}

function SuccessModal({onClose}: {onClose: () => void}) {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [onClose]);

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[300] p-4">
            <div
                ref={modalRef}
                className="bg-white rounded-xl shadow-ts-lg w-full max-w-md relative animate-in fade-in zoom-in duration-200"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 text-ts-text-secondary hover:text-ts-text-primary transition-colors"
                    aria-label="Закрыть"
                >
                    <X className="w-5 h-5"/>
                </button>

                <div className="p-6">
                    <h2 className="text-lg font-semibold text-ts-text-primary mb-2">Запрос отправлен</h2>
                    <p className="text-sm text-ts-text-secondary">
                        Запрос на формирование акта сверки взаиморасчётов отправлен в бухгалтерию.
                        Акт будет сформирован и отправлен на указанный email.
                    </p>
                </div>
                <div className="px-6 pb-6">
                    <button
                        onClick={onClose}
                        className="w-full bg-ts-brand-blue text-white font-medium py-2.5 rounded-lg hover:bg-ts-brand-blue-hover transition-colors"
                    >
                        Хорошо
                    </button>
                </div>
            </div>
        </div>
    );
}

export function ReconciliationForm({profile}: ReconciliationFormProps) {
    const {form, handleSubmit} = useReconciliationForm({
        defaultEmail: profile.email,
        defaultPhone: profile.phone,
    });

    const [showSuccess, setShowSuccess] = useState(false);

    if (!profile.counterparty_name) {
        return (
            <div className="p-4 bg-amber-50 rounded-lg text-sm text-ts-text-primary">
                Для заказа акта сверки необходимо быть привязанным к контрагенту.
            </div>
        );
    }

    return (
        <>
            <form onSubmit={(e) => handleSubmit(e, () => setShowSuccess(true))} className="space-y-6">
                <CounterpartyInfo
                    name={profile.counterparty_name}
                    inn={profile.counterparty_inn}
                    kpp={profile.counterparty_kpp}
                    ogrn={profile.counterparty_ogrn}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                        icon={Calendar}
                        label="Период с"
                        type="date"
                        required
                        value={form.data.date_from}
                        onChange={(e) => form.setData('date_from', e.target.value)}
                        error={form.errors.date_from}
                    />
                    <InputField
                        icon={Calendar}
                        label="Период по"
                        type="date"
                        required
                        value={form.data.date_to}
                        onChange={(e) => form.setData('date_to', e.target.value)}
                        error={form.errors.date_to}
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                        icon={Mail}
                        label="Email для отправки акта сверки"
                        type="email"
                        required
                        value={form.data.email}
                        onChange={(e) => form.setData('email', e.target.value)}
                        error={form.errors.email}
                        placeholder="example@mail.ru"
                    />

                    <div>
                        <label className="block text-sm font-medium text-ts-text-primary mb-1.5">
                            Телефон
                        </label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ts-text-secondary pointer-events-none"/>
                            <PhoneInput
                                value={form.data.phone ?? ''}
                                onChange={(value) => form.setData('phone', value || null)}
                                className="w-full pl-10 pr-4 py-2.5 text-sm border border-ts-border-input rounded-md bg-white text-ts-text-primary focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
                            />
                        </div>
                        <InputError message={form.errors.phone} className="mt-1.5"/>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={form.processing}
                    className="w-full sm:w-auto px-6 py-2.5 text-sm font-medium text-white bg-ts-brand-blue rounded-md hover:bg-ts-brand-blue-hover transition-colors focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {form.processing ? 'Отправка...' : 'Запросить акт сверки'}
                </button>
            </form>

            {showSuccess && (
                <SuccessModal onClose={() => setShowSuccess(false)}/>
            )}
        </>
    );
}