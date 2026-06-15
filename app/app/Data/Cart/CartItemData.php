<?php

declare(strict_types=1);

namespace App\Data\Cart;

use App\Models\CartItem;
use GeekCo\CommerceJson\Enums\CurrencyEnum;
use Spatie\LaravelData\Data;

class CartItemData extends Data
{
    public function __construct(
        public int $id,
        public string $offer_id,
        public int $quantity,
        public float $price_amount,
        public CurrencyEnum $price_currency,
        public float $subtotal,
        public ?CartItemProductData $product = null,
        public int $stock = 0,
        public ?string $brand = null,
    ) {}

    public static function fromModel(CartItem $item): self
    {
        $offer = $item->relationLoaded('offer') ? $item->offer : null;

        $stock = 0;
        $brand = null;

        if ($offer) {
            if ($offer->relationLoaded('stocks')) {
                $stock = (int) $offer->stocks->sum(fn ($s) => $s->quantity - ($s->quantity_reserved ?? 0));
            }

            if ($offer->relationLoaded('product') && $offer->product) {
                $brand = $offer->product->manufacturer_brand;
            }
        }

        return new self(
            id: $item->id,
            offer_id: $item->offer_id,
            quantity: $item->quantity,
            price_amount: (float) $item->price_amount,
            price_currency: $item->price_currency instanceof CurrencyEnum ? $item->price_currency : CurrencyEnum::from($item->price_currency),
            subtotal: $item->subtotal,
            product: $offer && $offer->relationLoaded('product') && $offer->product
                ? CartItemProductData::from($offer->product)
                : null,
            stock: $stock,
            brand: $brand,
        );
    }
}
