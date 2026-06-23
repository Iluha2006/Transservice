<?php

declare(strict_types=1);

namespace App\Queries\PickupPoint;

use GeekCo\CommerceJson\Queries\Query;

final class ListPickupPointsQuery extends Query
{
    public function __construct(
        public bool $onlyActive = true,
    ) {}
}
