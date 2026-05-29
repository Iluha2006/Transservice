import { Head } from '@inertiajs/react';
import { Header } from '@/components/Header';
import { CategoryCards } from '@/components/CategoryCards';
import { BrandLogos } from '@/components/BrandLogos';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { PickupPoints } from '@/components/PickupPoints';
import { Promotions } from '@/components/Promotions';
import { News } from '@/components/News';
import { Footer } from '@/components/Footer';

export default function Home() {
    return (
        <>
            <Head title="Главная" />
            <div className="min-h-screen bg-[#F5F7F9]">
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
