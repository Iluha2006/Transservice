<?php

declare(strict_types=1);

namespace App\Data\Product;

use Spatie\LaravelData\Data;

class ProductImageData extends Data
{
    public function __construct(
        public string $url,
        public ?string $alt = null,
        public bool $is_main = false,
        public int $sort = 0,
    ) {}
}
