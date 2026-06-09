<?php


namespace App\Queries\Product;

use App\Interfaces\ProductRepositoryInterface as InterfacesProductRepositoryInterface;


class GetPriceRangeHandler
{
    public function __construct(
        private readonly InterfacesProductRepositoryInterface $repository
    ) {}
    
    public function handle(): array
    {
        return $this->repository->getPriceRange();
    }
}