import { Head } from '@inertiajs/react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { BrandLogos } from '@/components/home/BrandLogos';
import { CategoryCards } from '@/components/home/CategoryCards';
import { News } from '@/components/home/News';
import { PickupPoints } from '@/components/home/PickupPoints';
import { Promotions } from '@/components/home/Promotions';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';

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
