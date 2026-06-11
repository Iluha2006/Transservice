<?php

declare(strict_types=1);

namespace App\Data\Cart;

use GeekCo\CommerceJson\Models\Product;
use Spatie\LaravelData\Data;

class CartItemProductData extends Data
{
    public function __construct(
        public string $id,
        public string $name,
        public ?string $code = null,
        public ?string $image = null,
    ) {}

    public static function fromModel(Product $product): self
    {
        return new self(
            id: $product->id,
            name: $product->name,
            code: $product->code,
            image: $product->relationLoaded('images') ? $product->images->first()?->url : null,
        );
    }
}
