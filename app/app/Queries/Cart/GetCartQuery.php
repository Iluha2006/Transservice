<?php

declare(strict_types=1);

namespace App\Queries\Cart;

use GeekCo\CommerceJson\Queries\Query;

class GetCartQuery extends Query
{
    public function __construct(
        public ?int $userId = null,
        public bool $loadRelations = true,
    ) {}
}
