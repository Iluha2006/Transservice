<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\TransportCompany;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<TransportCompany>
 */
class TransportCompanyFactory extends Factory
{
    protected $model = TransportCompany::class;

    public function definition(): array
    {
        return [
            'name' => fake()->company().' — доставка',
            'description' => fake()->optional()->sentence(),
            'website' => fake()->optional()->url(),
            'phone' => fake()->optional()->phoneNumber(),
            'logo' => null,
            'delivery_methods' => [
                [
                    'type' => 'door',
                    'label' => 'До двери',
                    'price' => fake()->optional()->randomFloat(2, 300, 2000),
                    'delivery_days' => fake()->randomElement(['1-3 дня', '2-5 дней', '3-7 дней']),
                ],
                [
                    'type' => 'terminal',
                    'label' => 'До терминала',
                    'price' => fake()->optional()->randomFloat(2, 0, 1000),
                    'delivery_days' => fake()->randomElement(['1-2 дня', '2-4 дня']),
                ],
            ],
            'is_active' => true,
            'sort' => fake()->unique()->numberBetween(0, 1000),
        ];
    }

    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_active' => false,
        ]);
    }
}
