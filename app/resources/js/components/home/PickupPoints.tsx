import { MapPin, Phone, Clock } from 'lucide-react';

export interface PickupPointData {
    name: string;
    address: string;
    phone: string | null;
    email: string | null;
    opening_hours: string | null;
    description: string | null;
    latitude: number;
    longitude: number;
    is_active: boolean;
    sort: number;
}

function extractCity(address: string): string {
    const match = address.match(/г\.?\s*([^,\d]+)/);

    if (match) {
        return `г. ${match[1].trim()}`;
    }

    return 'Москва';
}

interface Group {
    city: string;
    addresses: PickupPointData[];
}

function groupByCity(points: PickupPointData[]): Group[] {
    const map = new Map<string, PickupPointData[]>();

    for (const point of points) {
        const city = extractCity(point.address);

        if (!map.has(city)) {
            map.set(city, []);
        }

        map.get(city)!.push(point);
    }

    return Array.from(map.entries()).map(([city, addresses]) => ({ city, addresses }));
}

export function PickupPoints({ pickupPoints }: { pickupPoints?: PickupPointData[] }) {
    const branches = pickupPoints ? groupByCity(pickupPoints) : [];

    return (
        <section className="py-6 md:py-10 lg:py-12 bg-ts-bg-gray mb-10">
            <div className="container mx-auto px-2 sm:px-3 lg:px-4">
                <h2 className="text-xl md:text-2xl font-bold text-ts-text-primary mb-4 md:mb-8">Пункты выдачи</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">

                    {/* Left — branch list */}
                    <div className="space-y-4 min-w-0">
                        {branches.length === 0 && (
                            <p className="text-ts-text-secondary text-sm">Нет доступных пунктов выдачи</p>
                        )}
                        {branches.map((branch) => (
                            <div
                                key={branch.city}
                                className="bg-white p-4 md:p-5 shadow-sm rounded-md"
                            >
                                <h3 className="font-bold text-ts-brand-blue mb-3 flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-ts-brand-red"/>
                                    {branch.city}
                                </h3>
                                <ul className="space-y-3">
                                    {branch.addresses.map((addr) => (
                                        <li key={addr.address} className="text-sm text-ts-text-secondary space-y-1 pl-0 sm:pl-6">
                                            <p className="font-medium text-ts-text-primary">{addr.address}</p>
                                            {addr.phone && (
                                                <p className="flex items-center gap-1.5">
                                                    <Phone className="w-3 h-3 text-ts-text-secondary"/>
                                                    <a href={`tel:${addr.phone.replace(/[-\s()]/g, '')}`}
                                                       className="hover:text-ts-brand-blue transition-colors">
                                                        {addr.phone}
                                                    </a>
                                                </p>
                                            )}
                                            {addr.opening_hours && (
                                                <p className="flex items-center gap-1.5">
                                                    <Clock className="w-3 h-3 text-ts-text-secondary"/>
                                                    {addr.opening_hours.split('\n')[0]}
                                                </p>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Right — map with markers */}
                    <div
                        className="bg-white overflow-hidden shadow-sm min-h-[280px] md:min-h-[420px] relative rounded-md min-w-0"
                    >
                        <div className="absolute inset-0 bg-ts-bg-gray">
                            <svg className="w-full h-full opacity-30" viewBox="0 0 600 420" fill="none">
                                <rect width="600" height="420" fill="#c8dce8"/>
                                <line x1="0" y1="210" x2="600" y2="210" stroke="#b0cad8" strokeWidth="3"/>
                                <line x1="300" y1="0" x2="300" y2="420" stroke="#b0cad8" strokeWidth="3"/>
                                <line x1="0" y1="100" x2="600" y2="320" stroke="#b0cad8" strokeWidth="2"/>
                                <line x1="0" y1="320" x2="600" y2="100" stroke="#b0cad8" strokeWidth="2"/>
                                <line x1="150" y1="0" x2="150" y2="420" stroke="#b0cad8" strokeWidth="1.5"/>
                                <line x1="450" y1="0" x2="450" y2="420" stroke="#b0cad8" strokeWidth="1.5"/>
                                <line x1="0" y1="140" x2="600" y2="140" stroke="#b0cad8" strokeWidth="1.5"/>
                                <line x1="0" y1="280" x2="600" y2="280" stroke="#b0cad8" strokeWidth="1.5"/>
                            </svg>
                        </div>

                        {pickupPoints?.map((point) => (
                            <div
                                key={point.name}
                                className="absolute flex flex-col items-center"
                                style={{
                                    left: `${((point.longitude - 37) / 1.5) * 50 + 30}%`,
                                    top: `${((55.9 - point.latitude) / 0.6) * 40 + 10}%`,
                                    transform: 'translate(-50%, -100%)',
                                }}
                            >
                                <div
                                    className="w-7 h-7 rounded-full flex items-center justify-center shadow-md border-2 border-white bg-ts-brand-red"
                                >
                                    <MapPin className="w-3.5 h-3.5 text-white"/>
                                </div>
                                <span
                                    className="mt-1 text-[10px] font-bold text-white px-1.5 py-0.5 shadow bg-ts-brand-red rounded-sm"
                                >
                                    {point.name}
                                </span>
                            </div>
                        ))}

                        <div
                            className="absolute bottom-4 right-4 bg-white/90 text-xs text-ts-text-secondary px-3 py-1.5 rounded shadow">
                            © Транссервис — схематичная карта
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
