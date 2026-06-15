<?php

declare(strict_types=1);

namespace App\Data\Product\Option;

use Spatie\LaravelData\Data;

class PriceRangeData extends Data
{
    public function __construct(
        public readonly float $min,
        public readonly float $max,
    ) {}
}
