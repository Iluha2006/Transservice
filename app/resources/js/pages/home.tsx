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
            <div className="min-h-screen bg-ts-bg-gray">
                <Header />

                <main>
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
