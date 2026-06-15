<?php

declare(strict_types=1);

namespace App\Handlers\Queries\Product;

use App\Data\Product\GetFilteredProductsQueryData;
use App\Repositories\ProductRepository;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

final readonly class GetFilteredProductsHandler
{
    public function __construct(
        private ProductRepository $repository,
    ) {}

    public function handle(GetFilteredProductsQueryData $query): LengthAwarePaginator
    {
        return $this->repository->getFilteredProducts($query);
    }
}
