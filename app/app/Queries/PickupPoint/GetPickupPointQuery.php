<?php

declare(strict_types=1);

namespace App\Queries\PickupPoint;

use GeekCo\CommerceJson\Queries\Query;

final class GetPickupPointQuery extends Query
{
    public function __construct(
        public string $id,
    ) {}
}
