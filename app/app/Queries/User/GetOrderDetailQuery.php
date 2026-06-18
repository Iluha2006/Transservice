<?php

declare(strict_types=1);

namespace App\Queries\User;

use GeekCo\CommerceJson\Queries\Query;

class GetOrderDetailQuery extends Query
{
    public function __construct(
        public string $orderId,
        public string $counterpartyId,
    ) {}
}
