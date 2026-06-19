<?php

declare(strict_types=1);

namespace App\Data\Product;

use Spatie\LaravelData\Data;

class ProductComponentData extends Data
{
    public function __construct(
        public string $id,
        public string $name,
        public ?string $article = null,
        public float $quantity = 1,
    ) {}
}
