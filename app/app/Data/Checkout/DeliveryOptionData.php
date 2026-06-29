<?php

declare(strict_types=1);

namespace App\Data\Checkout;

use Spatie\LaravelData\Data;

final class DeliveryOptionData extends Data
{
    public function __construct(
        /** @var array<int, array{id: int, name: string, address: string, phone: ?string, opening_hours: ?string, description: ?string, latitude: float, longitude: float}> */
        public readonly array $pickup_points = [],

        /** @var array<int, array{id: int, name: string, description: ?string, phone: ?string, delivery_methods: ?array}> */
        public readonly array $transport_companies = [],
    ) {}
}
