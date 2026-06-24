<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\PickupPoint;
use Illuminate\Database\Seeder;

class PickupPointSeeder extends Seeder
{
    public function run(): void
    {
        $points = [
            [
                'name' => 'Главный склад (МКАД, 14-й км)',
                'address' => 'Московская обл., г. Видное, ул. Заводская, д. 10',
                'phone' => '+7 (495) 777-66-88',
                'email' => 'warehouse1@transserv.ru',
                'latitude' => 55.5510,
                'longitude' => 37.7096,
                'opening_hours' => "Пн-Пт: 08:00–20:00\nСб: 09:00–17:00\nВс: 10:00–16:00",
                'description' => 'Центральный склад, отгрузка оптовых заказов. Въезд через КПП №2.',
                'sort' => 10,
            ],
            [
                'name' => 'Склад (Север)',
                'address' => 'г. Москва, Дмитровское ш., д. 100',
                'phone' => '+7 (495) 777-66-81',
                'email' => 'warehouse2@transserv.ru',
                'latitude' => 55.8783,
                'longitude' => 37.5433,
                'opening_hours' => "Пн-Пт: 09:00–19:00\nСб: 10:00–16:00\nВс: выходной",
                'description' => 'Склад северного направления, удобная разгрузка фур.',
                'sort' => 20,
            ],
            [
                'name' => 'Пункт выдачи (Юг)',
                'address' => 'г. Москва, Варшавское ш., д. 170',
                'phone' => '+7 (495) 777-66-82',
                'email' => 'pickup-south@transserv.ru',
                'latitude' => 55.5822,
                'longitude' => 37.6196,
                'opening_hours' => "Пн-Пт: 09:00–20:00\nСб: 10:00–18:00\nВс: 10:00–15:00",
                'description' => 'Пункт выдачи мелкооптовых и розничных заказов. Есть парковка.',
                'sort' => 30,
            ],
            [
                'name' => 'Пункт выдачи (Восток)',
                'address' => 'г. Москва, ул. Электрозаводская, д. 21',
                'phone' => '+7 (495) 777-66-83',
                'email' => 'pickup-east@transserv.ru',
                'latitude' => 55.7790,
                'longitude' => 37.7108,
                'opening_hours' => "Пн-Пт: 09:00–19:00\nСб: 10:00–17:00\nВс: выходной",
                'description' => 'Пункт самовывоза в шаговой доступности от метро Электрозаводская.',
                'sort' => 40,
            ],
            [
                'name' => 'Пункт выдачи (Запад)',
                'address' => 'г. Москва, ул. Кутузова, д. 12',
                'phone' => '+7 (495) 777-66-84',
                'email' => 'pickup-west@transserv.ru',
                'latitude' => 55.7395,
                'longitude' => 37.5408,
                'opening_hours' => "Пн-Пт: 10:00–20:00\nСб: 11:00–17:00\nВс: 11:00–16:00",
                'description' => 'Пункт выдачи рядом с Кутузовским проспектом. Вход со двора.',
                'sort' => 50,
            ],
            [
                'name' => 'Склад (Юго-Восток)',
                'address' => 'г. Москва, Волгоградский пр-т, д. 32',
                'phone' => '+7 (495) 777-66-85',
                'email' => 'warehouse-se@transserv.ru',
                'latitude' => 55.7086,
                'longitude' => 37.7255,
                'opening_hours' => "Пн-Пт: 08:00–19:00\nСб: 09:00–15:00\nВс: выходной",
                'description' => 'Склад и пункт выдачи на Волгоградском проспекте. Грузовые места для фур.',
                'sort' => 60,
            ],
            [
                'name' => 'Пункт выдачи (Центр)',
                'address' => 'г. Москва, ул. Садовая-Самотёчная, д. 5',
                'phone' => '+7 (495) 777-66-86',
                'email' => 'pickup-center@transserv.ru',
                'latitude' => 55.7738,
                'longitude' => 37.6199,
                'opening_hours' => "Пн-Пт: 09:00–21:00\nСб: 10:00–19:00\nВс: 10:00–17:00",
                'description' => 'Пункт выдачи в центре Москвы, 5 минут от м. Цветной бульвар.',
                'sort' => 70,
            ],
            [
                'name' => 'Склад (Ленинградское ш.)',
                'address' => 'Московская обл., г. Химки, Ленинградское ш., д. 45',
                'phone' => '+7 (495) 777-66-87',
                'email' => 'warehouse-nw@transserv.ru',
                'latitude' => 55.9094,
                'longitude' => 37.4486,
                'opening_hours' => "Пн-Пт: 08:00–20:00\nСб: 09:00–17:00\nВс: 09:00–15:00",
                'description' => 'Склад северо-запад, удобный подъезд с Ленинградского шоссе.',
                'sort' => 80,
            ],
            [
                'name' => 'Пункт выдачи (Юго-Запад)',
                'address' => 'г. Москва, Ленинский пр-т, д. 120',
                'phone' => '+7 (495) 777-66-89',
                'email' => 'pickup-sw@transserv.ru',
                'latitude' => 55.6705,
                'longitude' => 37.5526,
                'opening_hours' => "Пн-Пт: 09:00–19:00\nСб: 10:00–17:00\nВс: выходной",
                'description' => 'Пункт выдачи на Ленинском проспекте, остановка «Универмаг Москва».',
                'sort' => 90,
            ],
            [
                'name' => 'Пункт выдачи (Северо-Восток)',
                'address' => 'г. Москва, ул. Сущёвский Вал, д. 5',
                'phone' => '+7 (495) 777-66-90',
                'email' => 'pickup-ne@transserv.ru',
                'latitude' => 55.7909,
                'longitude' => 37.6065,
                'opening_hours' => "Пн-Пт: 10:00–20:00\nСб: 10:00–18:00\nВс: 11:00–16:00",
                'description' => 'Пункт выдачи близ м. Марьина Роща. Работает ежедневно.',
                'sort' => 100,
            ],
        ];

        $this->command->info('Начало загрузки пунктов выдачи...');

        $created = 0;
        $existing = 0;

        foreach ($points as $point) {
            $model = PickupPoint::firstOrCreate(
                ['name' => $point['name']],
                $point,
            );

            if ($model->wasRecentlyCreated) {
                $created++;
            } else {
                $existing++;
            }
        }

        $this->command->info("  ✓ Создано пунктов выдачи: {$created}");
        $this->command->info("  ✓ Уже существовало: {$existing}");
    }
}
