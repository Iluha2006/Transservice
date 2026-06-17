<?php

declare(strict_types=1);

namespace App\Handlers\Queries\Product;

use App\Data\Product\Filter\FilterOptionsData;
use App\Data\Product\Option\FilterOptionData;
use App\Data\Product\Option\PriceRangeData;
use App\Repositories\CategoryRepository;
use App\Repositories\CounterpartyRepository;
use App\Repositories\ProductRepository;
use App\Repositories\WarehouseRepository;
use Illuminate\Support\Facades\Cache;

final readonly class GetFilterOptionsHandler
{
    private const string CACHE_KEY = 'product_filter_options';

    private const int CACHE_TTL = 300;

    public function __construct(
        private ProductRepository $productRepository,
        private CategoryRepository $categoryRepository,
        private CounterpartyRepository $counterpartyRepository,
        private WarehouseRepository $warehouseRepository,
    ) {}

    public function handle(): FilterOptionsData
    {
        $cached = Cache::get(self::CACHE_KEY);

        if ($cached !== null) {
            return $this->fromCache($cached);
        }

        return $this->buildAndCache();
    }

    private function buildAndCache(): FilterOptionsData
    {
        $options = $this->build();

        Cache::put(self::CACHE_KEY, [
            'price_min' => $options->price_range->min,
            'price_max' => $options->price_range->max,
            'available_sorts' => $options->available_sorts,
            'categories' => array_map(fn (FilterOptionData $d) => ['value' => $d->value, 'label' => $d->label], $options->categories),
            'partners' => array_map(fn (FilterOptionData $d) => ['value' => $d->value, 'label' => $d->label], $options->partners),
            'warehouses' => array_map(fn (FilterOptionData $d) => ['value' => $d->value, 'label' => $d->label], $options->warehouses),
        ], self::CACHE_TTL);

        return $options;
    }

    private function fromCache(array $cached): FilterOptionsData
    {
        return new FilterOptionsData(
            price_range: new PriceRangeData(
                min: (float) $cached['price_min'],
                max: (float) $cached['price_max'],
            ),
            available_sorts: $cached['available_sorts'],
            categories: array_map(fn (array $item) => new FilterOptionData(
                value: $item['value'],
                label: $item['label'],
            ), $cached['categories']),
            partners: array_map(fn (array $item) => new FilterOptionData(
                value: $item['value'],
                label: $item['label'],
            ), $cached['partners']),
            warehouses: array_map(fn (array $item) => new FilterOptionData(
                value: $item['value'],
                label: $item['label'],
            ), $cached['warehouses']),
        );
    }

    private function build(): FilterOptionsData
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
