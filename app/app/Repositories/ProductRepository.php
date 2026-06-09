<?php

namespace App\Repositories;

use App\Data\Product\GetFilteredProductsQueryData;
use App\Interfaces\ProductRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;
use GeekCo\CommerceJson\Models\Product;
use GeekCo\CommerceJson\Models\OfferPrice;
use GeekCo\CommerceJson\Models\Category;
use GeekCo\CommerceJson\Models\Counterparty;
use GeekCo\CommerceJson\Models\Warehouse;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;

class ProductRepository implements ProductRepositoryInterface
{
    public function getActiveProductsQuery(): Builder
    {
        return Product::query()->where('is_active', true);
    }
    
    public function applyFilters(Builder $query, array $filters): Builder
    {
        if (!empty($filters['price_min']) || !empty($filters['price_max'])) {
            $query->whereHas('offers.prices', function ($q) use ($filters) {
                if (!empty($filters['price_min'])) {
                    $q->where('price_amount', '>=', (float) $filters['price_min']);
                }
                if (!empty($filters['price_max'])) {
                    $q->where('price_amount', '<=', (float) $filters['price_max']);
                }
            });
        }
        
        if (!empty($filters['category_id'])) {
            $query->where('category_id', $filters['category_id']);
        }
    
        if (!empty($filters['partner_id'])) {
            $query->where('manufacturer_id', $filters['partner_id']);
        }
 
        if (!empty($filters['warehouse_id'])) {
            $query->whereHas('offers.stocks', function ($q) use ($filters) {
                $q->where('warehouse_id', $filters['warehouse_id']);
            });
        }
        
        return $query;
    }
    
    public function paginateWithRelations(Builder $query, int $perPage): LengthAwarePaginator
    {
        return $query
            ->with(['offers.prices', 'offers.stocks'])
            ->paginate($perPage);
    }
    
    public function getFilteredProducts(GetFilteredProductsQueryData $query): LengthAwarePaginator
    {
        $queryBuilder = $this->getActiveProductsQuery();
    
        $filters = array_filter([
            'price_min' => $query->price_min,
            'price_max' => $query->price_max,
            'category_id' => $query->category_id,
            'partner_id' => $query->partner_id,
            'warehouse_id' => $query->warehouse_id,
        ], fn($value) => !is_null($value));
        
        if (!empty($filters)) {
            $queryBuilder = $this->applyFilters($queryBuilder, $filters);
        }
        
      
        $sort = $query->sort ?? 'default';
        $queryBuilder = $this->applySorting($queryBuilder, $sort);
        
        return $this->paginateWithRelations($queryBuilder, $query->perPage);
    }
    
    
    private function applySorting(Builder $query, string $sort): Builder
    {
        switch ($sort) {
            case 'price_asc':
                return $query->leftJoin('offers', 'products.id', '=', 'offers.product_id')
                    ->leftJoin('offer_prices', 'offers.id', '=', 'offer_prices.offer_id')
                    ->select('products.*')
                    ->groupBy('products.id')
                    ->orderByRaw('MIN(offer_prices.price_amount) ASC');
                    
            case 'price_desc':
                return $query->leftJoin('offers', 'products.id', '=', 'offers.product_id')
                    ->leftJoin('offer_prices', 'offers.id', '=', 'offer_prices.offer_id')
                    ->select('products.*')
                    ->groupBy('products.id')
                    ->orderByRaw('MAX(offer_prices.price_amount) DESC');
                    
            default:
                return $query->orderBy('products.id', 'desc');
        }
    }
    
    public function getPriceRange(): array
    {
        return [
            'min' => (float) (OfferPrice::min('price_amount') ?? 0),
            'max' => (float) (OfferPrice::max('price_amount') ?? 0),
        ];
    }
    
    public function getAvailableSorts(): array
    {
        return [
            ['value' => 'default', 'label' => 'По умолчанию'],
            ['value' => 'price_asc', 'label' => 'Цена: по возрастанию'],
            ['value' => 'price_desc', 'label' => 'Цена: по убыванию'],
        ];
    }
    
    public function getCategories(): array
    {
        return Category::where('is_active', true)
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn($c) => ['value' => $c->id, 'label' => $c->name])
            ->toArray();
    }
    
    public function getPartners(): array
    {
        return Counterparty::where('is_active', true)
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn($c) => ['value' => $c->id, 'label' => $c->name])
            ->toArray();
    }
    
    public function getWarehouses(): array
    {
        return Warehouse::where('is_active', true)
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn($w) => ['value' => $w->id, 'label' => $w->name])
            ->toArray();
    }
}