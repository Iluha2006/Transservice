<?php

namespace App\Data\Product;

use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Min;
use Spatie\LaravelData\Attributes\Validation\Numeric;
use Spatie\LaravelData\Data;

class GetFilteredProductsQueryData extends Data
{
    public function __construct(
        #[Max(50)]
        public readonly ?string $sort_by = null,

        #[Max(4)]
        public readonly ?string $sort_dir = null,

        #[Numeric, Min(0)]
        public readonly ?float $price_min = null,

        #[Numeric, Min(0)]
        public readonly ?float $price_max = null,

        public readonly ?string $category_id = null,

        public readonly ?string $partner_id = null,

        public readonly ?string $warehouse_id = null,

        #[Min(1), Max(100)]
        public readonly int $perPage = 15
    ) {}
}
