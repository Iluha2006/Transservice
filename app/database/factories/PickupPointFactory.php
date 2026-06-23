<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\PickupPoint;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PickupPoint>
 */
class PickupPointFactory extends Factory
{
    protected $model = PickupPoint::class;

    public function definition(): array
    {
        return [
            'name' => fake()->company().' — пункт выдачи',
            'address' => fake()->address(),
            'phone' => fake()->optional()->phoneNumber(),
            'email' => fake()->optional()->companyEmail(),
            'latitude' => fake()->latitude(55.55, 55.85),
            'longitude' => fake()->longitude(37.30, 37.80),
            'opening_hours' => "Пн-Пт: 09:00–19:00\nСб: 10:00–17:00\nВс: выходной",
            'description' => fake()->optional()->sentence(),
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
