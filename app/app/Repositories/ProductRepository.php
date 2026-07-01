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

        $query = $this->newQuery()->where('is_active', true)
            ->with([
                'offers.product',
                'offers.prices.priceType',
                'offers.stocks.warehouse',
            ]);

        $query = $this->applyFilters($query, $data);
        $query = $this->applySorting($query, $data->sort_by, $data->sort_dir, $table);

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

    private function applySorting(Builder $query, ?string $sortBy, ?string $sortDir, string $table): Builder
    {
        if ($sortBy === null || $sortBy === '' || $sortBy === 'default') {
            return $query->orderBy($table.'.id', 'desc');
        }

        $dir = strtolower($sortDir ?? 'asc') === 'desc' ? 'desc' : 'asc';

        return match ($sortBy) {
            'price' => $dir === 'asc'
                ? $query->orderBy(
                    OfferPrice::selectRaw('MIN(COALESCE(price_with_discount_amount, price_amount))')
                        ->whereIn('offer_id', Offer::select('id')
                            ->whereColumn('product_id', $table.'.id')
                            ->whereNull('deleted_at')
                        )
                )
                : $query->orderBy(
                    OfferPrice::selectRaw('MAX(COALESCE(price_with_discount_amount, price_amount))')
                        ->whereIn('offer_id', Offer::select('id')
                            ->whereColumn('product_id', $table.'.id')
                            ->whereNull('deleted_at')
                        ),
                    'desc'
                ),

            'name' => $query->orderBy($table.'.name', $dir),

            'supplier' => $query->orderBy($table.'.manufacturer_brand', $dir),

            'article' => $query->orderBy($table.'.code', $dir),

            'stock' => $query->orderBy(
                Stock::selectRaw('COALESCE(SUM(quantity - COALESCE(quantity_reserved, 0)), 0)')
                    ->whereIn('offer_id', Offer::select('id')
                        ->whereColumn('product_id', $table.'.id')
                        ->whereNull('deleted_at')
                    ),
                $dir
            ),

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
            new SortOptionData(value: 'supplier_asc', label: 'Производитель (А-Я)'),
            new SortOptionData(value: 'supplier_desc', label: 'Производитель (Я-А)'),
            new SortOptionData(value: 'article_asc', label: 'Номер (по возрастанию)'),
            new SortOptionData(value: 'article_desc', label: 'Номер (по убыванию)'),
            new SortOptionData(value: 'name_asc', label: 'Наименование (А-Я)'),
            new SortOptionData(value: 'name_desc', label: 'Наименование (Я-А)'),
            new SortOptionData(value: 'price_asc', label: 'Цена (по возрастанию)'),
            new SortOptionData(value: 'price_desc', label: 'Цена (по убыванию)'),
            new SortOptionData(value: 'stock_asc', label: 'Наличие (по возрастанию)'),
            new SortOptionData(value: 'stock_desc', label: 'Наличие (по убыванию)'),
        ];
    }
}
