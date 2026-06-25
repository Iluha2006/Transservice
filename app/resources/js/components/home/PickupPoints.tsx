import { memo, useCallback, useEffect, useRef, useState } from 'react';
import WarehouseMaps from '@/components/Maps/WarehouseMaps';
import type { PickupPointData } from '@/types/pickupPoint';
import { AddressCard } from './AddressCard';

const PickupPoints = memo(function PickupPoints({ pickupPoints }: { pickupPoints?: PickupPointData[] }) {
    const points = pickupPoints ?? [];
    const [isVisible, setIsVisible] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = containerRef.current;

        if (!el) {
            return;

        }
        
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
             { rootMargin: '200px' }
        );

        observer.observe(el);

        return () => observer.disconnect();
    }, []);

    const mapRef = useRef<{
        openBalloon: (name: string) => void;
        setCenter: (coords: [number, number]) => void;
    } | null>(null);

    const handleAddressClick = useCallback((address: PickupPointData) => {
        if (mapRef.current) {
            mapRef.current.openBalloon(address.name);
            mapRef.current.setCenter([address.lat, address.lan]);
        }
    }, []);

    return (
        <section className="py-6 md:py-10 bg-ts-bg-gray mb-10">
            <div className="container mx-auto px-2 sm:px-3 lg:px-4">
                <h2 className="text-xl md:text-2xl font-bold text-ts-text-primary mb-4 md:mb-8">Пункты выдачи</h2>

                {points.length === 0 ? (
                    <p className="text-ts-text-secondary text-sm">Нет доступных пунктов выдачи</p>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-6 md:gap-8">
                        <div className="space-y-4 cursor-pointer min-w-0 overflow-y-auto max-h-70 md:max-h-105 pr-1">
                            {points.map((addr) => (
                                <AddressCard key={addr.address} address={addr} onClick={handleAddressClick} />
                            ))}
                        </div>

                        <div
                            ref={containerRef}
                            className="overflow-hidden min-h-70 md:min-h-105 relative rounded-md min-w-0"
                        >
                            {isVisible ? (
                                <WarehouseMaps warehouses={points} ref={mapRef} />
                            ) : (
                                <div className="w-full h-full min-h-70 md:min-h-105 bg-ts-bg-gray animate-pulse rounded-md" />
                            )}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
});

export { PickupPoints };