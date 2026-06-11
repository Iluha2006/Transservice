<?php

declare(strict_types=1);

namespace App\Data\Product\Filter;

use App\Data\Product\PriceRangeData;
use App\Data\Product\SortOptionData;
use App\Data\Product\FilterOptionData;
use App\Data\Product\Option\PriceRangeData as OptionPriceRangeData;

class FilterOptionsDTO
{
    public function __construct(
        public readonly OptionPriceRangeData $price_range,
        public readonly array $available_sorts,
        public readonly array $categories,
        public readonly array $partners,
        public readonly array $warehouses,
    ) {}
    
   
    public function toArray(): array
    {
        return [
            'price_range' => $this->price_range,
            'available_sorts' => $this->available_sorts,
            'categories' => $this->categories,
            'partners' => $this->partners,
            'warehouses' => $this->warehouses,
        ];
    }
}