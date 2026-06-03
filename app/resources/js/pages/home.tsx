import { Head } from '@inertiajs/react';
import { BrandLogos } from '@/components/BrandLogos';
import { CategoryCards } from '@/components/CategoryCards';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { News } from '@/components/News';
import { PickupPoints } from '@/components/PickupPoints';
import { Promotions } from '@/components/Promotions';
import { WhyChooseUs } from '@/components/WhyChooseUs';

export default function Home() {
    return (
        <>
            <Head title="Главная" />
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header />

                <main className="container mx-auto px-2 sm:px-3 lg:px-4 max-w-full">
                    <CategoryCards />
                    <BrandLogos />
                    <WhyChooseUs />
                    <PickupPoints />
                    <Promotions />
                    <News />
                </main>

                <Footer />
            </div>
        </>
    );
}
