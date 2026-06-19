<?php

declare(strict_types=1);

namespace App\Data\Product;

use Spatie\LaravelData\Data;

class CustomAttributeData extends Data
{
    public function __construct(
        public string $key,
        public string $value,
    ) {}
}
