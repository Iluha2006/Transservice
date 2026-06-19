<?php

declare(strict_types=1);

namespace App\Data\Product;

use Spatie\LaravelData\Data;

class ProductSpecData extends Data
{
    public function __construct(
        public string $name,
        public string $value,
        public ?string $unit = null,
    ) {}
}
