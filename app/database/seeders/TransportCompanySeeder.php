<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\TransportCompany;
use Illuminate\Database\Seeder;

class TransportCompanySeeder extends Seeder
{
    public function run(): void
    {
        $this->command->info('Начало загрузки транспортных компаний...');

        $companies = [
            [
                'name' => 'Деловые Линии',
                'description' => 'Крупнейшая транспортная компания России. Доставка по всей стране, более 2000 городов. Сроки от 1 дня.',
                'website' => 'https://www.dellin.ru',
                'phone' => '8-800-100-10-00',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери', 'price' => 800, 'delivery_days' => '2-7 дней'],
                    ['type' => 'terminal', 'label' => 'До терминала', 'price' => 500, 'delivery_days' => '1-5 дней'],
                ],
                'sort' => 10,
            ],
            [
                'name' => 'ПЭК (Первая Экспедиционная Компания)',
                'description' => 'Один из лидеров рынка грузоперевозок. Широкая сеть терминалов, надёжность и оперативность.',
                'website' => 'https://www.pecom.ru',
                'phone' => '8-800-700-60-60',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери', 'price' => 750, 'delivery_days' => '2-7 дней'],
                    ['type' => 'terminal', 'label' => 'До терминала', 'price' => 450, 'delivery_days' => '1-5 дней'],
                ],
                'sort' => 20,
            ],
            [
                'name' => 'СДЭК',
                'description' => 'Экспресс-доставка документов и грузов. Подходит для срочных заказов и небольших отправлений.',
                'website' => 'https://www.cdek.ru',
                'phone' => '8-800-250-96-00',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери', 'price' => 600, 'delivery_days' => '1-4 дня'],
                    ['type' => 'terminal', 'label' => 'До терминала', 'price' => 350, 'delivery_days' => '1-3 дня'],
                    ['type' => 'pickup', 'label' => 'Самовывоз из ПВЗ', 'price' => 0, 'delivery_days' => '1-3 дня'],
                ],
                'sort' => 30,
            ],
            [
                'name' => 'Байкал-Сервис',
                'description' => 'Грузоперевозки по России и СНГ. Полный спектр логистических услуг, включая складское хранение.',
                'website' => 'https://www.baikalsr.ru',
                'phone' => '8-800-555-30-00',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери', 'price' => 700, 'delivery_days' => '2-7 дней'],
                    ['type' => 'terminal', 'label' => 'До терминала', 'price' => 400, 'delivery_days' => '1-5 дней'],
                ],
                'sort' => 40,
            ],
            [
                'name' => 'Возовоз',
                'description' => 'Автоматизированная транспортная компания. Удобный онлайн-сервис для расчёта и отслеживания грузов.',
                'website' => 'https://vozovoz.ru',
                'phone' => '8-800-500-10-10',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери', 'price' => 650, 'delivery_days' => '2-6 дней'],
                    ['type' => 'terminal', 'label' => 'До терминала', 'price' => 380, 'delivery_days' => '1-4 дня'],
                ],
                'sort' => 50,
            ],
            [
                'name' => 'ЖелДорЭкспедиция',
                'description' => 'Железнодорожные и мультимодальные перевозки. Оптимальна для крупногабаритных и тяжеловесных грузов.',
                'website' => 'https://www.jde.ru',
                'phone' => '8-800-700-77-00',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери', 'price' => 900, 'delivery_days' => '3-10 дней'],
                    ['type' => 'terminal', 'label' => 'До терминала', 'price' => 550, 'delivery_days' => '2-7 дней'],
                ],
                'sort' => 60,
            ],
            [
                'name' => 'Грузовичкофф',
                'description' => 'Перевозки малым коммерческим транспортом. Идеально для небольших партий запчастей и срочной доставки.',
                'website' => 'https://gruzovichkof.ru',
                'phone' => '8-800-555-55-55',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери', 'price' => 500, 'delivery_days' => '1-3 дня'],
                    ['type' => 'terminal', 'label' => 'До терминала', 'price' => 300, 'delivery_days' => '1-2 дня'],
                ],
                'sort' => 70,
            ],
            [
                'name' => 'Энергия',
                'description' => 'Транспортная компания с фокусом на Сибирь и Дальний Восток. Надёжная доставка в отдалённые регионы.',
                'website' => 'https://www.energiatk.ru',
                'phone' => '8-800-200-50-50',
                'delivery_methods' => [
                    ['type' => 'terminal', 'label' => 'До терминала', 'price' => 350, 'delivery_days' => '2-6 дней'],
                    ['type' => 'door', 'label' => 'До двери', 'price' => 700, 'delivery_days' => '3-10 дней'],
                ],
                'sort' => 80,
            ],
            [
                'name' => 'КИТ',
                'description' => 'КИТ — крупнейший оператор сборных грузов. Перевозки по России и международные направления.',
                'website' => 'https://kittlc.ru',
                'phone' => '8-800-200-80-80',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери', 'price' => 650, 'delivery_days' => '2-7 дней'],
                    ['type' => 'terminal', 'label' => 'До терминала', 'price' => 400, 'delivery_days' => '1-5 дней'],
                ],
                'sort' => 90,
            ],
            [
                'name' => 'Пони Экспресс',
                'description' => 'Экспресс-доставка для срочных заказов. Доставка день в день по Москве и Санкт-Петербургу.',
                'website' => 'https://www.ponyexpress.ru',
                'phone' => '8-800-775-55-55',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери (экспресс)', 'price' => 1000, 'delivery_days' => '1-2 дня'],
                    ['type' => 'terminal', 'label' => 'До терминала', 'price' => 500, 'delivery_days' => '1-2 дня'],
                ],
                'sort' => 100,
            ],
        ];

        $created = 0;
        $existing = 0;

        foreach ($companies as $company) {
            $model = TransportCompany::firstOrCreate(
                ['name' => $company['name']],
                $company,
            );

            if ($model->wasRecentlyCreated) {
                $created++;
            } else {
                $existing++;
            }
        }

        $this->command->info("  ✓ Создано транспортных компаний: {$created}");
        $this->command->info("  ✓ Уже существовало: {$existing}");
    }
}
