<?php

declare(strict_types=1);

namespace App\Data\Search;

use GeekCo\CommerceJson\Data\PaginationData;
use Spatie\LaravelData\Data;

class SearchResultData extends Data
{
    public function __construct(
        public string $query,
        public PaginationData $pagination,
        /** @var SearchProductData[] */
        public array $items = [],
        /** @var SearchProductData[] */
        public array $analogues = [],
    ) {}
}
