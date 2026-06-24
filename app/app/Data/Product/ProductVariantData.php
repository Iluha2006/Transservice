<?php

declare(strict_types=1);

namespace App\Data\Product;

use Spatie\LaravelData\Data;

class ProductVariantData extends Data
{
    public function __construct(
        public string $id,
        public string $name,
        public ?string $code = null,
        public ?string $barcode = null,
    ) {}
}
