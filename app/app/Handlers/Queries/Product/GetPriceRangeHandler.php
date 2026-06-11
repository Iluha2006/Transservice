<?php

declare(strict_types=1);

namespace App\Handlers\Queries\Product;

use App\Data\Product\Option\PriceRangeData as OptionPriceRangeData;
use App\Data\Product\PriceRangeData;
use App\Repositories\ProductRepository;

final readonly class GetPriceRangeHandler
{
    public function __construct(
        private ProductRepository $repository,
    ) {}

    public function handle(): OptionPriceRangeData
    {
        return $this->repository->getPriceRange();
    }
}
