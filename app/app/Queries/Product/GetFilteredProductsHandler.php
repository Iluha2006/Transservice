<?php

namespace App\Queries\Product;

use App\Data\Product\GetFilteredProductsQueryData;
use App\Interfaces\ProductRepositoryInterface;

class GetFilteredProductsHandler
{
    public function __construct(
        private readonly ProductRepositoryInterface $repository,
    ) {}
    
    public function handle(GetFilteredProductsQueryData $query): \Illuminate\Contracts\Pagination\LengthAwarePaginator
    {
        return $this->repository->getFilteredProducts($query);
    }
}