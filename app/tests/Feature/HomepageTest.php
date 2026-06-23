<?php

declare(strict_types=1);

use App\Models\PickupPoint;
use Inertia\Testing\AssertableInertia;

test('homepage loads successfully', function () {
    $response = $this->get(route('home'));

    $response->assertOk();
});

test('homepage passes pickup points as inertia prop', function () {
    PickupPoint::factory()->create(['name' => 'Точка А', 'sort' => 10]);
    PickupPoint::factory()->create(['name' => 'Точка Б', 'sort' => 20]);
    PickupPoint::factory()->inactive()->create(['name' => 'Неактивная']);

    $response = $this->get(route('home'));

    $response->assertInertia(fn (AssertableInertia $page) => $page
        ->component('home')
        ->has('pickupPoints', 2)
        ->where('pickupPoints.0.name', 'Точка А')
        ->where('pickupPoints.1.name', 'Точка Б'),
    );
});
