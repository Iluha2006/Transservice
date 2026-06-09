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

    public function search(string $query, int $perPage = 20): LengthAwarePaginator
    {
        $searchTerm = '%'.$query.'%';
        $table = $this->model->getTable();

        return $this->model
            ->where('is_active', true)
            ->where(function (Builder $q) use ($searchTerm) {
                $q->where('name', 'ilike', $searchTerm)
                    ->orWhere('code', 'ilike', $searchTerm)
                    ->orWhere('barcode', 'ilike', $searchTerm)
                    ->orWhere('manufacturer_brand', 'ilike', $searchTerm);
            })
            ->addSelect([
                'min_price' => OfferPrice::selectRaw('MIN(COALESCE(price_with_discount_amount, price_amount))')
                    ->whereIn('offer_id', Offer::select('id')
                        ->whereColumn('product_id', $table.'.id')
                        ->whereNull('deleted_at')
                    ),
            ])
            ->addSelect([
                'total_stock' => Stock::selectRaw('COALESCE(SUM(quantity - COALESCE(quantity_reserved, 0)), 0)')
                    ->whereIn('offer_id', Offer::select('id')
                        ->whereColumn('product_id', $table.'.id')
                        ->whereNull('deleted_at')
                    ),
            ])
            ->with([
                'images' => fn ($q) => $q->where('is_main', true)->take(1),
                'category',
            ])
            ->orderByRaw('CASE WHEN code ILIKE ? THEN 0 ELSE 1 END', [$query.'%'])
            ->orderBy('name')
            ->paginate($perPage);
    }
}
