<?php

declare(strict_types=1);

namespace App\Handlers\Queries\Product;

use App\Data\Product\Filter\FilterOptionsData;
use App\Repositories\CategoryRepository;
use App\Repositories\CounterpartyRepository;
use App\Repositories\ProductRepository;
use App\Repositories\WarehouseRepository;

final readonly class GetFilterOptionsHandler
{
    public function __construct(
        private ProductRepository $productRepository,
        private CategoryRepository $categoryRepository,
        private CounterpartyRepository $counterpartyRepository,
        private WarehouseRepository $warehouseRepository,
    ) {}

    public function handle(): FilterOptionsData
    {
        return new FilterOptionsData(
            price_range: $this->productRepository->getPriceRange(),
            available_sorts: $this->productRepository->getAvailableSorts(),
            categories: $this->categoryRepository->getActiveAsOptions(),
            partners: $this->counterpartyRepository->getActiveAsOptions(),
            warehouses: $this->warehouseRepository->getActiveAsOptions(),
        );
    }
}
