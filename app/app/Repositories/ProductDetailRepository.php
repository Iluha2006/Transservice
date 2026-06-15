<?php

declare(strict_types=1);

namespace App\Repositories;

use GeekCo\CommerceJson\Models\Product;

class ProductDetailRepository
{
    public function __construct(
        protected Product $model,
    ) {}

    public function findWithDetail(string $id): Product
    {
        return $this->model
            ->with([
                'images' => fn ($q) => $q->orderBy('sort')->orderBy('created_at'),
                'propertyValues.propertyDefinition',
                'category',
                'offers.prices',
                'offers.stocks.warehouse',
                'analogues.images',
                'analogues.offers.prices',
            ])
            ->findOrFail($id);
    }
}
