import {Warehouse, ArrowRightLeft, Zap, ShieldCheck} from 'lucide-react';

const features = [
    {
        Icon: Warehouse,
        title: 'Собственный склад',
        description: 'Современный складской комплекс площадью более 5 000 м² с профессиональной системой хранения.',
    },
    {
        Icon: ArrowRightLeft,
        title: 'Прямые поставки',
        description: 'Работаем напрямую с производителями — без посредников, что обеспечивает конкурентную цену.',
    },
    {
        Icon: Zap,
        title: 'Быстрая логистика',
        description: 'Собственный автопарк и курьерская служба. Доставка по Москве — в день заказа.',
    },
    {
        Icon: ShieldCheck,
        title: 'Оригинальные детали',
        description: 'Гарантия подлинности на все позиции. Только сертифицированная продукция от брендов-производителей.',
    },
];

export function WhyChooseUs() {
    return (
        <section className="bg-white py-12" style={{marginBottom: 40}}>
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-[#2C3E50] mb-8">Почему выбирают Транссервис</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map(({Icon, title, description}) => (
                        <div
                            key={title}
                            className="flex flex-col items-start gap-4 p-6 border border-gray-100 hover:border-[#1A5BA5]/30 hover:shadow-sm transition-all"
                            style={{borderRadius: 8}}
                        >
                            <div
                                className="w-12 h-12 flex items-center justify-center shrink-0"
                                style={{backgroundColor: '#EBF2FA', borderRadius: 8}}
                            >
                                <Icon className="w-6 h-6" style={{color: '#1A5BA5'}}/>
                            </div>
                            <div>
                                <h3 className="font-bold text-[#2C3E50] mb-1">{title}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
