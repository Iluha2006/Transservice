import { MapPin } from 'lucide-react';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { AddressCard } from '@/components/home/AddressCard';
import { MapErrorBoundary } from '@/components/Maps/MapErrorBoundary';
import WarehouseMaps from '@/components/Maps/WarehouseMaps';
import type { WarehouseMapsHandle } from '@/components/Maps/WarehouseMaps';
import { MAPS_API_ORIGIN } from '@/config/yandex';
import type { PickupPointData } from '@/types/pickupPoint';

const PickupPoints = memo(function PickupPoints({ pickupPoints }: { pickupPoints?: PickupPointData[] }) {
    const points = pickupPoints ?? [];
    const [isNearViewport, setIsNearViewport] = useState(false);
    const [activeName, setActiveName] = useState<string | null>(null);
    const activeNameRef = useRef<string | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<WarehouseMapsHandle | null>(null);
    const preconnectAdded = useRef(false);

    useEffect(() => {
        const el = containerRef.current;

        if (!el) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsNearViewport(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '200px' }
        );

        observer.observe(el);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (isNearViewport && !preconnectAdded.current) {
            const link = document.createElement('link');
            link.rel = 'preconnect';
            link.href = MAPS_API_ORIGIN;
            document.head.appendChild(link);
            preconnectAdded.current = true;
        }
    }, [isNearViewport]);

    const handleBalloonClose = useCallback(() => {
        setActiveName(null);
        activeNameRef.current = null;
    }, []);

    const handleAddressClick = useCallback((address: PickupPointData) => {
        if (!mapRef.current) {
            return;
        }

        if (activeNameRef.current === address.name) {
            mapRef.current.closeBalloon();
            setActiveName(null);
            activeNameRef.current = null;
        } else {
            mapRef.current.flyTo([address.latitude, address.longitude], address.name);
            setActiveName(address.name);
            activeNameRef.current = address.name;
        }
    }, []);

    return (
        <section className="py-6 md:py-10 bg-ts-bg-gray mb-10">
            <div className="container mx-auto px-2 sm:px-3 lg:px-4">
                <h2 className="text-xl md:text-2xl font-bold text-ts-text-primary mb-4 md:mb-8">Пункты выдачи</h2>

                {points.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 gap-3">
                        <MapPin className="w-8 h-8 text-ts-text-secondary" />
                        <p className="text-ts-text-secondary text-sm">Нет доступных пунктов выдачи</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-6 md:gap-8">
                        <div className="space-y-4 cursor-pointer min-w-0 overflow-y-auto max-h-70 md:max-h-[420px] pr-1">
                            {points.map((addr) => (
                                <AddressCard
                                    key={addr.address}
                                    address={addr}
                                    onClick={handleAddressClick}
                                    isSelected={activeName === addr.name}
                                />
                            ))}
                        </div>

                        <div
                            ref={containerRef}
                            className="overflow-hidden min-h-70 md:min-h-[420px] relative rounded-md min-w-0"
                        >
                            {isNearViewport ? (
                                <MapErrorBoundary>
                                    <WarehouseMaps warehouses={points} ref={mapRef} onBalloonClose={handleBalloonClose} />
                                </MapErrorBoundary>
                            ) : (
                                <div className="w-full h-full min-h-70 md:min-h-[420px] bg-ts-bg-search/10 flex flex-col items-center justify-center gap-3 rounded-md motion-safe:animate-pulse">
                                    <div className="w-12 h-12 rounded-full bg-ts-brand-blue/20" />
                                    <div className="h-4 w-48 rounded bg-ts-brand-blue/10" />
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
});

export { PickupPoints };
