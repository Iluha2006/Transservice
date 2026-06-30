<?php

declare(strict_types=1);

namespace App\Queries\Product;

use GeekCo\CommerceJson\Queries\Query;

class GetProductAnalogueQuery extends Query
{
    public function __construct(
        public string $productId,
    ) {}
}
