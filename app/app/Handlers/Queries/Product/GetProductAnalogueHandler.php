<?php

declare(strict_types=1);

namespace App\Handlers\Queries\Product;

use App\Queries\Product\GetProductAnalogueQuery;
use App\Repositories\SearchRepository;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Queries\QueryInterface;

final readonly class GetProductAnalogueHandler implements QueryHandlerInterface
{
    public function __construct(
        private SearchRepository $searchRepository,
    ) {}

    public function handle(QueryInterface $query): mixed
    {
        assert($query instanceof GetProductAnalogueQuery);

        return $this->searchRepository->findWithAnalogue($query->productId);
    }
}
