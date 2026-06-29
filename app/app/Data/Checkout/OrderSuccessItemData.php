<?php

declare(strict_types=1);

namespace App\Data\Checkout;

use Spatie\LaravelData\Data;

final class OrderSuccessItemData extends Data
{
    public function __construct(
        public readonly string $product_name,
        public readonly ?string $product_code,
        public readonly float $quantity,
        public readonly float $price_amount,
        public readonly float $total_amount,
    ) {}
}
