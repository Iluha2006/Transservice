<?php


namespace App\Interfaces;

use App\Data\Product\GetFilteredProductsQueryData;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface ProductRepositoryInterface
{
    public function getActiveProductsQuery(): Builder;
    public function applyFilters(Builder $query, array $filters): Builder;
    public function paginateWithRelations(Builder $query, int $perPage): LengthAwarePaginator;
    public function getPriceRange(): array;
    public function getAvailableSorts(): array;
    public function getCategories(): array;
    public function getPartners(): array;
    public function getWarehouses(): array;

    public function getFilteredProducts(GetFilteredProductsQueryData $query): LengthAwarePaginator;
}