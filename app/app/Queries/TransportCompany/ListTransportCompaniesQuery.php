<?php

declare(strict_types=1);

namespace App\Queries\TransportCompany;

use GeekCo\CommerceJson\Queries\Query;

final class ListTransportCompaniesQuery extends Query
{
    public function __construct(
        public bool $onlyActive = true,
    ) {}
}
