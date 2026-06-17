<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Data\Product\GetFilteredProductsQueryData;
use App\Data\Product\Option\PriceRangeData;
use App\Data\Product\Option\SortOptionData;
use GeekCo\CommerceJson\Models\Offer;
use GeekCo\CommerceJson\Models\OfferPrice;
use GeekCo\CommerceJson\Models\Product;
use GeekCo\CommerceJson\Models\Stock;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class ProductRepository extends BaseRepository
{
    public function __construct(Product $model)
    {
        parent::__construct($model);
    }

    public function getFilteredProducts(GetFilteredProductsQueryData $data): LengthAwarePaginator
    {
        $table = $this->model->getTable();

        $query = $this->newQuery()->where('is_active', true);

        $query = $this->applyFilters($query, $data);
        $query = $this->applySorting($query, $data->sort ?? 'default', $table);

        $query->addSelect([
            'first_offer_id' => Offer::select('id')
                ->whereColumn('product_id', $table.'.id')
                ->whereNull('deleted_at')
                ->limit(1),
        ]);

        $query->addSelect([
            'min_price' => OfferPrice::selectRaw('MIN(COALESCE(price_with_discount_amount, price_amount))')
                ->whereIn('offer_id', Offer::select('id')
                    ->whereColumn('product_id', $table.'.id')
                    ->whereNull('deleted_at')
                ),
        ]);

        $query->addSelect([
            'total_stock' => Stock::selectRaw('COALESCE(SUM(quantity - COALESCE(quantity_reserved, 0)), 0)')
                ->whereIn('offer_id', Offer::select('id')
                    ->whereColumn('product_id', $table.'.id')
                    ->whereNull('deleted_at')
                ),
        ]);

        return $query->paginate($data->perPage);
    }

    private function applyFilters(Builder $query, GetFilteredProductsQueryData $filters): Builder
    {
        if ($filters->price_min !== null || $filters->price_max !== null) {
            $query->whereHas('offers.prices', function ($q) use ($filters) {
                $priceExpr = DB::raw('COALESCE(price_with_discount_amount, price_amount)');
                if ($filters->price_min !== null) {
                    $q->where($priceExpr, '>=', $filters->price_min);
                }
                if ($filters->price_max !== null) {
                    $q->where($priceExpr, '<=', $filters->price_max);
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

    private function applySorting(Builder $query, string $sort, string $table): Builder
    {
        return match ($sort) {
            'price_asc' => $query->orderBy(
                OfferPrice::selectRaw('MIN(price_amount)')
                    ->whereIn('offer_id', Offer::select('id')
                        ->whereColumn('product_id', $table.'.id')
                        ->whereNull('deleted_at')
                    )
            ),

            'price_desc' => $query->orderBy(
                OfferPrice::selectRaw('MAX(price_amount)')
                    ->whereIn('offer_id', Offer::select('id')
                        ->whereColumn('product_id', $table.'.id')
                        ->whereNull('deleted_at')
                    ),
                'desc'
            ),

            'name_asc' => $query->orderBy($table.'.name'),

            'name_desc' => $query->orderBy($table.'.name', 'desc'),

            default => $query->orderBy($table.'.id', 'desc'),
        };
    }

    public function getPriceRange(): PriceRangeData
    {
        $min = (float) Cache::remember('product_price_min', 3600, fn () => (float) (OfferPrice::min('price_amount') ?? 0));
        $max = (float) Cache::remember('product_price_max', 3600, fn () => (float) (OfferPrice::max('price_amount') ?? 0));

        return new PriceRangeData(min: $min, max: $max);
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
