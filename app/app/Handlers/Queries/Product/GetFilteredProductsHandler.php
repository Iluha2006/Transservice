<?php

declare(strict_types=1);

namespace App\Handlers\Queries\Product;

use App\Data\Product\GetFilteredProductsQueryData;
use App\Queries\Product\GetFilteredProductsQuery;
use App\Repositories\ProductRepository;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Queries\QueryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use InvalidArgumentException;

final readonly class GetFilteredProductsHandler implements QueryHandlerInterface
{
    public function __construct(
        private ProductRepository $repository,
    ) {}

    public function handle(QueryInterface $query): LengthAwarePaginator
    {
        if (! $query instanceof GetFilteredProductsQuery) {
            throw new InvalidArgumentException(sprintf(
                'Expected %s, got %s',
                GetFilteredProductsQuery::class,
                $query::class,
            ));
        }

        $data = new GetFilteredProductsQueryData(
            sort_by: $query->sort_by,
            sort_dir: $query->sort_dir,
            price_min: $query->price_min,
            price_max: $query->price_max,
            category_id: $query->category_id,
            partner_id: $query->partner_id,
            warehouse_id: $query->warehouse_id,
            perPage: $query->perPage,
        );

        return $this->repository->getFilteredProducts($data);
    }
}
