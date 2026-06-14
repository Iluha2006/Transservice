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
    ) {}

    public static function fromModel(CartItem $item): self
    {
        return new self(
            id: $item->id,
            offer_id: $item->offer_id,
            quantity: $item->quantity,
            price_amount: (float) $item->price_amount,
            price_currency: $item->price_currency instanceof CurrencyEnum ? $item->price_currency : CurrencyEnum::from($item->price_currency),
            subtotal: $item->subtotal,
            product: $item->relationLoaded('offer') && $item->offer?->relationLoaded('product') && $item->offer->product
                ? CartItemProductData::from($item->offer->product)
                : null,
        );
    }
}
