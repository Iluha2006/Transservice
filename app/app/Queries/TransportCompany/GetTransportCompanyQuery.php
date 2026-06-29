<?php

declare(strict_types=1);

namespace App\Queries\TransportCompany;

use GeekCo\CommerceJson\Queries\Query;

final class GetTransportCompanyQuery extends Query
{
    public function __construct(
        public string $id,
    ) {}
}
