<?php

declare(strict_types=1);

namespace App\Data\Product\Filter;

use App\Data\Product\Option\PriceRangeData;
use Spatie\LaravelData\Data;

class FilterOptionsData extends Data
{
    public function __construct(
        public readonly PriceRangeData $price_range,
        public readonly array $available_sorts,
        public readonly array $categories,
        public readonly array $partners,
        public readonly array $warehouses,
    ) {}
}
