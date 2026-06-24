<?php

declare(strict_types=1);

namespace App\Data\Product;

use Spatie\LaravelData\Data;

class PriceTypeData extends Data
{
    public function __construct(
        public string $id,
        public string $name,
        public ?string $currency = null,
        public ?string $description = null,
        public bool $is_default = false,
    ) {}
}
