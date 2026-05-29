import {MapPin, Phone, Clock} from 'lucide-react';

const branches = [
    {
        city: 'Москва',
        addresses: [
            {street: 'ул. Кржижановского, д. 36', phone: '+7 (495) 777-66-88', hours: 'Пн–Пт 9:00–18:00'},
            {street: 'Волгоградский пр-кт, 32', phone: '+7 (495) 777-66-99', hours: 'Пн–Пт 9:00–18:00'},
        ],
    },
    {
        city: 'Санкт-Петербург',
        addresses: [
            {street: 'Софийская ул., д. 73', phone: '+7 (812) 777-66-88', hours: 'Пн–Пт 9:00–17:00'},
        ],
    },
    {
        city: 'Краснодар',
        addresses: [
            {street: 'ул. Крылова, д. 74', phone: '+7 (861) 777-66-88', hours: 'Пн–Пт 9:00–17:00'},
        ],
    },
    {
        city: 'Екатеринбург',
        addresses: [
            {street: 'ул. Фурманова, д. 4', phone: '+7 (343) 777-66-88', hours: 'Пн–Пт 9:00–17:00'},
        ],
    },
];

export function PickupPoints() {
    return (
        <section className="py-12" style={{backgroundColor: '#F5F7F9', marginBottom: 40}}>
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-[#2C3E50] mb-8">Пункты выдачи</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Left — branch list */}
                    <div className="space-y-4">
                        {branches.map((branch) => (
                            <div
                                key={branch.city}
                                className="bg-white p-5 shadow-sm"
                                style={{borderRadius: 8}}
                            >
                                <h3 className="font-bold text-[#1A5BA5] mb-3 flex items-center gap-2">
                                    <MapPin className="w-4 h-4" style={{color: '#E31E24'}}/>
                                    {branch.city}
                                </h3>
                                <ul className="space-y-3">
                                    {branch.addresses.map((addr) => (
                                        <li key={addr.street} className="text-sm text-gray-600 space-y-1 pl-6">
                                            <p className="font-medium text-[#2C3E50]">{addr.street}</p>
                                            <p className="flex items-center gap-1.5">
                                                <Phone className="w-3 h-3 text-gray-400"/>
                                                <a href={`tel:${addr.phone.replace(/\s|\(|\)|-/g, '')}`}
                                                   className="hover:text-[#1A5BA5] transition-colors">
                                                    {addr.phone}
                                                </a>
                                            </p>
                                            <p className="flex items-center gap-1.5">
                                                <Clock className="w-3 h-3 text-gray-400"/>
                                                {addr.hours}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Right — map placeholder with red markers */}
                    <div
                        className="bg-white overflow-hidden shadow-sm min-h-[420px] relative"
                        style={{borderRadius: 8}}
                    >
                        {/* Static map background */}
                        <div className="absolute inset-0" style={{backgroundColor: '#d4e3f0'}}>
                            {/* Simple SVG map pattern */}
                            <svg className="w-full h-full opacity-30" viewBox="0 0 600 420" fill="none">
                                <rect width="600" height="420" fill="#c8dce8"/>
                                {/* Roads */}
                                <line x1="0" y1="210" x2="600" y2="210" stroke="#b0cad8" strokeWidth="3"/>
                                <line x1="300" y1="0" x2="300" y2="420" stroke="#b0cad8" strokeWidth="3"/>
                                <line x1="0" y1="100" x2="600" y2="320" stroke="#b0cad8" strokeWidth="2"/>
                                <line x1="0" y1="320" x2="600" y2="100" stroke="#b0cad8" strokeWidth="2"/>
                                <line x1="150" y1="0" x2="150" y2="420" stroke="#b0cad8" strokeWidth="1.5"/>
                                <line x1="450" y1="0" x2="450" y2="420" stroke="#b0cad8" strokeWidth="1.5"/>
                                <line x1="0" y1="140" x2="600" y2="140" stroke="#b0cad8" strokeWidth="1.5"/>
                                <line x1="0" y1="280" x2="600" y2="280" stroke="#b0cad8" strokeWidth="1.5"/>
                                {/* Blocks */}
                                <rect x="60" y="60" width="60" height="40" fill="#b8cdd8" rx="3"/>
                                <rect x="160" y="60" width="80" height="30" fill="#b8cdd8" rx="3"/>
                                <rect x="340" y="80" width="70" height="45" fill="#b8cdd8" rx="3"/>
                                <rect x="460" y="60" width="80" height="35" fill="#b8cdd8" rx="3"/>
                                <rect x="60" y="170" width="50" height="50" fill="#b8cdd8" rx="3"/>
                                <rect x="160" y="160" width="90" height="40" fill="#b8cdd8" rx="3"/>
                                <rect x="340" y="160" width="60" height="55" fill="#b8cdd8" rx="3"/>
                                <rect x="460" y="170" width="70" height="40" fill="#b8cdd8" rx="3"/>
                                <rect x="80" y="300" width="70" height="50" fill="#b8cdd8" rx="3"/>
                                <rect x="200" y="310" width="80" height="40" fill="#b8cdd8" rx="3"/>
                                <rect x="360" y="300" width="65" height="50" fill="#b8cdd8" rx="3"/>
                                <rect x="470" y="310" width="80" height="40" fill="#b8cdd8" rx="3"/>
                            </svg>
                        </div>

                        {/* Red map markers */}
                        {[
                            {x: '30%', y: '40%', label: 'Москва'},
                            {x: '55%', y: '20%', label: 'Санкт-Петербург'},
                            {x: '20%', y: '72%', label: 'Краснодар'},
                            {x: '72%', y: '38%', label: 'Екатеринбург'},
                        ].map((marker) => (
                            <div
                                key={marker.label}
                                className="absolute flex flex-col items-center"
                                style={{left: marker.x, top: marker.y, transform: 'translate(-50%, -100%)'}}
                            >
                                <div
                                    className="w-7 h-7 rounded-full flex items-center justify-center shadow-md border-2 border-white"
                                    style={{backgroundColor: '#E31E24'}}
                                >
                                    <MapPin className="w-3.5 h-3.5 text-white"/>
                                </div>
                                <span
                                    className="mt-1 text-[10px] font-bold text-white px-1.5 py-0.5 shadow"
                                    style={{backgroundColor: '#E31E24', borderRadius: 4}}
                                >
                                    {marker.label}
                                </span>
                            </div>
                        ))}

                        <div
                            className="absolute bottom-4 right-4 bg-white/90 text-xs text-gray-500 px-3 py-1.5 rounded shadow">
                            © Транссервис — схематичная карта
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
