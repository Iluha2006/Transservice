import {Calendar, Phone, Mail, Send, CheckCircle2} from 'lucide-react';
import {useState} from 'react';
import InputError from '@/components/input-error';
import PhoneInput from '@/components/phone-input';
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogAction,
} from '@/components/ui/alert-dialog';
import {useReconciliationForm} from '@/hooks/useReconciliationForm';
import type {ReconciliationProfileData} from '@/types/reconciliation';

interface ReconciliationFormProps {
    profile: ReconciliationProfileData;
}

function InputField({icon: Icon, label, error, ...props}: {
    icon: typeof Calendar;
    label: string;
    error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <div>
            <label className="block text-sm font-medium text-ts-text-primary mb-1.5">
                {label}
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

function CounterpartyInfo({name, inn}: {name: string; inn: string | null}) {
    return (
        <div className="bg-gray-50 rounded-lg p-4 text-sm text-ts-text-secondary space-y-1">
            <p><span className="font-medium text-ts-text-primary">Контрагент:</span> {name}</p>
            {inn && <p><span className="font-medium text-ts-text-primary">ИНН:</span> {inn}</p>}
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                        icon={Calendar}
                        label="Период с"
                        type="date"
                        value={form.data.date_from}
                        onChange={(e) => form.setData('date_from', e.target.value)}
                        error={form.errors.date_from}
                    />
                    <InputField
                        icon={Calendar}
                        label="Период по"
                        type="date"
                        value={form.data.date_to}
                        onChange={(e) => form.setData('date_to', e.target.value)}
                        error={form.errors.date_to}
                    />
                </div>

                <InputField
                    icon={Mail}
                    label="Email для отправки акта сверки"
                    type="email"
                    value={form.data.email}
                    onChange={(e) => form.setData('email', e.target.value)}
                    error={form.errors.email}
                    placeholder="example@mail.ru"
                />

                <div>
                    <label className="block text-sm font-medium text-ts-text-primary mb-1.5">
                        Телефон (необязательно)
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

                <CounterpartyInfo name={profile.counterparty_name} inn={profile.counterparty_inn}/>

                <button
                    type="submit"
                    disabled={form.processing}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-ts-brand-blue rounded-md hover:bg-ts-brand-blue-hover transition-colors focus:outline-2 focus:outline-ts-brand-blue focus:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Send className="w-4 h-4"/>
                    {form.processing ? 'Отправка...' : 'Отправить запрос'}
                </button>
            </form>

            <AlertDialog open={showSuccess} onOpenChange={setShowSuccess}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0"/>
                            <AlertDialogTitle>Запрос отправлен</AlertDialogTitle>
                        </div>
                        <AlertDialogDescription className="mt-2">
                            Запрос на формирование акта сверки взаиморасчётов отправлен в бухгалтерию.
                            Акт будет сформирован и отправлен на указанный email.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction
                            onClick={() => setShowSuccess(false)}
                            className="bg-ts-brand-blue text-white hover:bg-ts-brand-blue-hover border-0"
                        >
                            Хорошо
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}