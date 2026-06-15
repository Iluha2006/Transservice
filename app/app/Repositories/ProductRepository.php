<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Data\Product\GetFilteredProductsQueryData;
use App\Data\Product\Option\PriceRangeData;
use App\Data\Product\Option\SortOptionData;
use GeekCo\CommerceJson\Models\OfferPrice;
use GeekCo\CommerceJson\Models\Product;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;

class ProductRepository extends BaseRepository
{
    public function __construct(Product $model)
    {
        parent::__construct($model);
    }

    public function getFilteredProducts(GetFilteredProductsQueryData $data): LengthAwarePaginator
    {
        $query = $this->newQuery()->where('is_active', true);

        $query = $this->applyFilters($query, $data);
        $query = $this->applySorting($query, $data->sort ?? 'default');

        return $query
            ->with(['offers.prices', 'offers.stocks'])
            ->paginate($data->perPage);
    }

    private function applyFilters(Builder $query, GetFilteredProductsQueryData $filters): Builder
    {
        if ($filters->price_min !== null || $filters->price_max !== null) {
            $query->whereHas('offers.prices', function ($q) use ($filters) {
                if ($filters->price_min !== null) {
                    $q->where('price_amount', '>=', $filters->price_min);
                }
                if ($filters->price_max !== null) {
                    $q->where('price_amount', '<=', $filters->price_max);
                }
            });
        }

        if ($filters->category_id !== null) {
            $query->where('category_id', $filters->category_id);
        }

        if ($filters->partner_id !== null) {
            $query->where('manufacturer_id', $filters->partner_id);
        }

        if ($filters->warehouse_id !== null) {
            $query->whereHas('offers.stocks', function ($q) use ($filters) {
                $q->where('warehouse_id', $filters->warehouse_id);
            });
        }

        return $query;
    }

    private function applySorting(Builder $query, string $sort): Builder
    {
        return match ($sort) {
            'price_asc' => $query
                ->leftJoin('offers', 'products.id', '=', 'offers.product_id')
                ->leftJoin('offer_prices', 'offers.id', '=', 'offer_prices.offer_id')
                ->select('products.*')
                ->groupBy('products.id')
                ->orderByRaw('MIN(offer_prices.price_amount) ASC'),

            'price_desc' => $query
                ->leftJoin('offers', 'products.id', '=', 'offers.product_id')
                ->leftJoin('offer_prices', 'offers.id', '=', 'offer_prices.offer_id')
                ->select('products.*')
                ->groupBy('products.id')
                ->orderByRaw('MAX(offer_prices.price_amount) DESC'),

            default => $query->orderBy('products.id', 'desc'),
        };
    }

    public function getPriceRange(): PriceRangeData
    {
        return new PriceRangeData(
            min: (float) (OfferPrice::min('price_amount') ?? 0),
            max: (float) (OfferPrice::max('price_amount') ?? 0),

        );
    }

    public function getAvailableSorts(): array
    {
        return [
            new SortOptionData(value: 'default', label: 'По умолчанию'),
            new SortOptionData(value: 'price_asc', label: 'Цена: по возрастанию'),
            new SortOptionData(value: 'price_desc', label: 'Цена: по убыванию'),
        ];
    }
}
