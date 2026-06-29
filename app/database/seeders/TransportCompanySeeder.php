<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\TransportCompany;
use Illuminate\Database\Seeder;

class TransportCompanySeeder extends Seeder
{
    public function run(): void
    {
        if ($this->command) {
            $this->command->info('Начало загрузки транспортных компаний...');
        }

        $companies = [
            [
                'name' => 'Деловые Линии',
                'description' => 'Крупнейшая транспортная компания России. Доставка по всей стране, более 2000 городов. Сроки от 1 дня.',
                'website' => 'https://www.dellin.ru',
                'phone' => '8-800-100-10-00',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери'],
                    ['type' => 'terminal', 'label' => 'До терминала'],
                ],
                'sort' => 10,
            ],
            [
                'name' => 'ПЭК (Первая Экспедиционная Компания)',
                'description' => 'Один из лидеров рынка грузоперевозок. Широкая сеть терминалов, надёжность и оперативность.',
                'website' => 'https://www.pecom.ru',
                'phone' => '8-800-700-60-60',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери'],
                    ['type' => 'terminal', 'label' => 'До терминала'],
                ],
                'sort' => 20,
            ],
            [
                'name' => 'СДЭК',
                'description' => 'Экспресс-доставка документов и грузов. Подходит для срочных заказов и небольших отправлений.',
                'website' => 'https://www.cdek.ru',
                'phone' => '8-800-250-96-00',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери'],
                    ['type' => 'terminal', 'label' => 'До терминала'],
                ],
                'sort' => 30,
            ],
            [
                'name' => 'Байкал-Сервис',
                'description' => 'Грузоперевозки по России и СНГ. Полный спектр логистических услуг, включая складское хранение.',
                'website' => 'https://www.baikalsr.ru',
                'phone' => '8-800-555-30-00',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери'],
                    ['type' => 'terminal', 'label' => 'До терминала'],
                ],
                'sort' => 40,
            ],
            [
                'name' => 'Возовоз',
                'description' => 'Автоматизированная транспортная компания. Удобный онлайн-сервис для расчёта и отслеживания грузов.',
                'website' => 'https://vozovoz.ru',
                'phone' => '8-800-500-10-10',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери'],
                    ['type' => 'terminal', 'label' => 'До терминала'],
                ],
                'sort' => 50,
            ],
            [
                'name' => 'ЖелДорЭкспедиция',
                'description' => 'Железнодорожные и мультимодальные перевозки. Оптимальна для крупногабаритных и тяжеловесных грузов.',
                'website' => 'https://www.jde.ru',
                'phone' => '8-800-700-77-00',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери'],
                    ['type' => 'terminal', 'label' => 'До терминала'],
                ],
                'sort' => 60,
            ],
            [
                'name' => 'Грузовичкофф',
                'description' => 'Перевозки малым коммерческим транспортом. Идеально для небольших партий запчастей и срочной доставки.',
                'website' => 'https://gruzovichkof.ru',
                'phone' => '8-800-555-55-55',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери'],
                    ['type' => 'terminal', 'label' => 'До терминала'],
                ],
                'sort' => 70,
            ],
            [
                'name' => 'Энергия',
                'description' => 'Транспортная компания с фокусом на Сибирь и Дальний Восток. Надёжная доставка в отдалённые регионы.',
                'website' => 'https://www.energiatk.ru',
                'phone' => '8-800-200-50-50',
                'delivery_methods' => [
                    ['type' => 'terminal', 'label' => 'До терминала'],
                    ['type' => 'door', 'label' => 'До двери'],
                ],
                'sort' => 80,
            ],
            [
                'name' => 'КИТ',
                'description' => 'КИТ — крупнейший оператор сборных грузов. Перевозки по России и международные направления.',
                'website' => 'https://kittlc.ru',
                'phone' => '8-800-200-80-80',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери'],
                    ['type' => 'terminal', 'label' => 'До терминала'],
                ],
                'sort' => 90,
            ],
            [
                'name' => 'Пони Экспресс',
                'description' => 'Экспресс-доставка для срочных заказов. Доставка день в день по Москве и Санкт-Петербургу.',
                'website' => 'https://www.ponyexpress.ru',
                'phone' => '8-800-775-55-55',
                'delivery_methods' => [
                    ['type' => 'door', 'label' => 'До двери (экспресс)'],
                    ['type' => 'terminal', 'label' => 'До терминала'],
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
