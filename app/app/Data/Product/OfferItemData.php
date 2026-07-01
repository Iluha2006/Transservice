<?php

declare(strict_types=1);

namespace App\Data\Product;

use Spatie\LaravelData\Data;

class OfferItemData extends Data
{
    public function __construct(
        public string $id,
        public string $brand,
        public string $article,
        public string $name,
        public float $price,
        public int $stock_quantity,
        public ?string $warehouse = null,
        public ?string $warehouse_id = null,
        public ?string $warehouse_city = null,
        public bool $is_promo = false,
        public ?int $discount_percent = null,
        public ?float $original_price = null,
        public ?PriceTypeData $price_type = null,
        public ?float $min_quantity = null,
        public ?string $unit_short_name = null,
    ) {}
}
