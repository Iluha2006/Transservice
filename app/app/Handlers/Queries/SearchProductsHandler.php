<?php

declare(strict_types=1);

namespace App\Handlers\Queries;

use App\Queries\SearchProductsQuery;
use App\Repositories\SearchRepository;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Queries\QueryInterface;

final readonly class SearchProductsHandler implements QueryHandlerInterface
{
    public function __construct(
        private SearchRepository $repository,
    ) {}

    public function handle(QueryInterface $query): mixed
    {
        assert($query instanceof SearchProductsQuery);

        return $this->repository->search($query->query, $query->perPage, $query->sort_by, $query->sort_dir, $query->searchType);
    }
}
