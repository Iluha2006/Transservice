<?php

declare(strict_types=1);

namespace App\Queries;

use GeekCo\CommerceJson\Queries\Query;

class SearchProductsQuery extends Query
{
    public function __construct(
        public string $query,
        public int $perPage = 20,
        public ?string $sort_by = null,
        public ?string $sort_dir = null,
        public ?string $searchType = null,
    ) {}
}
