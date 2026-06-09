<?php


namespace App\Queries\Product;

use App\Interfaces\ProductRepositoryInterface;

class GetFilterOptionsQuery
{
    public function __construct(
        private readonly ProductRepositoryInterface $repository
    ) {}
    
    public function handle(): array
    {
        return [
            'price_range' => $this->repository->getPriceRange(),
            'available_sorts' => $this->repository->getAvailableSorts(), 
            'categories' => $this->repository->getCategories(),
            'partners' => $this->repository->getPartners(),
            'warehouses' => $this->repository->getWarehouses(),
        ];
    }
}