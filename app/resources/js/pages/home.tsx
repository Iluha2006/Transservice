import { Head, usePage } from '@inertiajs/react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { BrandLogos } from '@/components/home/BrandLogos';
import { CategoryCards } from '@/components/home/CategoryCards';
import { News } from '@/components/home/News';
import { PickupPoints } from '@/components/home/PickupPoints';
import { Promotions } from '@/components/home/Promotions';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { appRoutes } from '@/lib/app-routes';

export default function Home() {
    const {name} = usePage<{name: string}>().props;

    return (
        <>
            <Head title="Главная">
                <meta name="description" content={`${name} — оптовый гипермаркет автозапчастей для коммерческого транспорта. Собственный склад 5 000 м², прямые поставки, 50+ брендов. Более 15 лет на рынке. Доставка по всей России.`}/>
                <meta property="og:title" content={`${name} — оптовый гипермаркет автозапчастей`}/>
                <meta property="og:description" content="Оптовые поставки автозапчастей для коммерческого транспорта. Склад 5 000 м², прямые поставки, 50+ мировых брендов."/>
                <meta property="og:type" content="website"/>
                <link rel="canonical" href={appRoutes.home.url()}/>
            </Head>
            <div className="min-h-screen bg-ts-bg-gray overflow-x-hidden max-w-full">
                <Header />

                <main className="container mx-auto px-2 sm:px-3 lg:px-4 max-w-full">
                    <h1 className="sr-only">{name} — оптовый гипермаркет автозапчастей для коммерческого транспорта</h1>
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
