<?php

declare(strict_types=1);

namespace App\Queries\Product;

use GeekCo\CommerceJson\Queries\Query;

class GetFilteredProductsQuery extends Query
{
    public function __construct(
        public ?string $sort_by = null,
        public ?string $sort_dir = null,
        public ?float $price_min = null,
        public ?float $price_max = null,
        public ?string $category_id = null,
        public ?string $partner_id = null,
        public ?string $warehouse_id = null,
        public int $perPage = 15,
    ) {}
}
