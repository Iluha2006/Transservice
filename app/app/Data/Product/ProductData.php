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
        $offer = $product->offers->first();

        $price = 0;
        $currency = CurrencyEnum::RUB;
        if ($offer && $offer->prices) {
            $offerPrice = $offer->prices->first();
            $price = $offerPrice?->price_amount ?? 0;
            $currency = $offerPrice?->price_currency ?? CurrencyEnum::RUB;
        }

        $stock = 0;
        if ($offer && $offer->stocks) {
            $stock = $offer->stocks->sum('quantity');
        }

        return new self(
            id: $product->id,
            offer_id: $offer?->id,
            name: $product->name,
            article: $product->code,
            supplier: $product->manufacturer_brand,
            price: (float) $price,
            stock: (int) $stock,
            delivery_days: (int) config('shop.default_delivery_days', 3),
            currency: $currency->value,
        );
    }
}
