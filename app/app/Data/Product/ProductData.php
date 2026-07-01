<?php

declare(strict_types=1);

namespace App\Data\Product;

use Spatie\LaravelData\Data;

class ProductData extends Data
{
    /** @param OfferItemData[] $offers */
    public function __construct(
        public string $id,
        public ?string $offer_id,
        public string $name,
        public ?string $article,
        public ?string $supplier,
        public float $price,
        public int $stock,
        public int $delivery_days,
        public string $currency,
        public ?string $unit_short_name = null,
        public array $offers = [],
    ) {}
}
