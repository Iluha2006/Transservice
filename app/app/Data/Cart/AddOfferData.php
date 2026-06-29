<?php

declare(strict_types=1);

namespace App\Data\Cart;

use Spatie\LaravelData\Attributes\Validation\IntegerType;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Min;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Attributes\Validation\Uuid;
use Spatie\LaravelData\Data;

class AddOfferData extends Data
{
    public function __construct(
        #[Required, StringType, Uuid]
        public string $offer_id,

        #[StringType, Uuid]
        public ?string $warehouse_id = null,

        #[IntegerType, Min(1), Max(999999)]
        public int $quantity = 1,
    ) {}
}
