<?php

declare(strict_types=1);

namespace App\Data\Cart;

use App\Models\Cart;
use App\Models\CartItem;
use Spatie\LaravelData\Data;

class CartData extends Data
{
    public function __construct(
        /** @var array<CartItemData> */
        public array $items,
        public float $total,
        public int $count,
    ) {}

    public static function fromModel(Cart $cart): self
    {
        $items = $cart->relationLoaded('items')
            ? $cart->items->map(fn (CartItem $item) => CartItemData::fromModel($item))->values()->all()
            : [];

        return new self(
            items: $items,
            total: $cart->total,
            count: $cart->items->sum('quantity'),
        );
    }
}
