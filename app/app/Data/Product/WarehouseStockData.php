<?php

declare(strict_types=1);

namespace App\Data\Product;

use Spatie\LaravelData\Data;

class WarehouseStockData extends Data
{
    public function __construct(
        public string $warehouse_name,
        public ?string $warehouse_city = null,
        public int $quantity = 0,
    ) {}
}
