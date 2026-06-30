<?php

declare(strict_types=1);

namespace App\Repositories;

use GeekCo\CommerceJson\Models\Offer;
use GeekCo\CommerceJson\Models\OfferPrice;
use GeekCo\CommerceJson\Models\Product;
use GeekCo\CommerceJson\Models\Stock;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Pagination\LengthAwarePaginator;

class SearchRepository
{
    public function __construct(
        protected Product $model
    ) {}

    public function search(string $query, int $perPage = 20, ?string $sortBy = null, ?string $sortDir = null, ?string $searchType = null): LengthAwarePaginator
    {
        $searchTerm = '%'.$query.'%';
        $exactCodeTerm = $query.'%';
        $table = $this->model->getTable();

        $baseQuery = $this->model
            ->with([
                'category',
                'offers.product',
                'offers.prices.priceType',
                'offers.stocks.warehouse',
            ])
            ->where('is_active', true);

        $baseQuery = $this->applySearchType($baseQuery, $query, $searchTerm, $searchType);

        $baseQuery = $this->applySorting($baseQuery, $sortBy, $sortDir, $table, $exactCodeTerm);

        $baseQuery->addSelect([
            'first_offer_id' => Offer::select('id')
                ->whereColumn('product_id', $table.'.id')
                ->whereNull('deleted_at')
                ->limit(1),
        ]);

        $baseQuery->addSelect([
            'min_price' => OfferPrice::selectRaw('MIN(COALESCE(price_with_discount_amount, price_amount))')
                ->whereIn('offer_id', Offer::select('id')
                    ->whereColumn('product_id', $table.'.id')
                    ->whereNull('deleted_at')
                ),
        ]);

        $baseQuery->addSelect([
            'total_stock' => Stock::selectRaw('COALESCE(SUM(quantity - COALESCE(quantity_reserved, 0)), 0)')
                ->whereIn('offer_id', Offer::select('id')
                    ->whereColumn('product_id', $table.'.id')
                    ->whereNull('deleted_at')
                ),
        ]);

        return $baseQuery->paginate($perPage);
    }

    public function findWithAnalogue(string $id): ?Product
    {
        return $this->model
            ->with([
                'offers.product',
                'offers.prices.priceType',
                'offers.stocks.warehouse',
                'analogues' => fn ($q) => $q->where('is_active', true),
                'analogues.offers.product',
                'analogues.offers.prices.priceType',
                'analogues.offers.stocks.warehouse',
            ])
            ->find($id);
    }

    private function applySearchType(Builder $query, string $rawQuery, string $searchTerm, ?string $searchType): Builder
    {
        return match ($searchType) {
            'exact_number' => $query->where(function (Builder $q) use ($rawQuery) {
                $q->where('code', 'ilike', $rawQuery)
                    ->orWhere('barcode', 'ilike', $rawQuery);
            }),
            'starts_with_number' => $query->where(function (Builder $q) use ($rawQuery) {
                $q->where('code', 'ilike', $rawQuery.'%')
                    ->orWhere('barcode', 'ilike', $rawQuery.'%');
            }),
            'by_name' => $query->where('name', 'ilike', $searchTerm),
            default => $query->where(function (Builder $q) use ($rawQuery) {
                $q->where('code', 'ilike', $rawQuery)
                    ->orWhere('barcode', 'ilike', $rawQuery);
            }),
        };
    }

    private function applySorting(Builder $query, ?string $sortBy, ?string $sortDir, string $table, string $exactCodeTerm): Builder
    {
        if ($sortBy === null || $sortBy === '' || $sortBy === 'default') {
            return $query
                ->orderByRaw('CASE WHEN code ILIKE ? THEN 0 ELSE 1 END', [$exactCodeTerm])
                ->orderBy($table.'.name');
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

            default => $query
                ->orderByRaw('CASE WHEN code ILIKE ? THEN 0 ELSE 1 END', [$exactCodeTerm])
                ->orderBy($table.'.name'),
        };
    }
}
