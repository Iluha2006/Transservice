<?php

declare(strict_types=1);

namespace App\Queries\Product;

use GeekCo\CommerceJson\Queries\Query;

class GetProductDetailQuery extends Query
{
    public function __construct(
        public string $id,
    ) {}
}
