<?php

declare(strict_types=1);

namespace App\Data\Product;

use GeekCo\CommerceJson\Enums\CurrencyEnum;
use GeekCo\CommerceJson\Models\Product;
use Spatie\LaravelData\Data;

class ProductData extends Data
{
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
    ) {}

    public static function fromModel(Product $product): self
    {
        $price = $product->min_price !== null ? (float) $product->min_price : 0;
        $stock = $product->total_stock !== null ? (int) $product->total_stock : 0;

        return new self(
            id: $product->id,
            offer_id: $product->first_offer_id,
            name: $product->name,
            article: $product->code,
            supplier: $product->manufacturer_brand,
            price: $price,
            stock: $stock,
            delivery_days: (int) config('shop.default_delivery_days', 3),
            currency: CurrencyEnum::RUB->value,
        );
    }
}
