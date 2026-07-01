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
                'propertyValues.propertyDefinition',
                'category',
                'offers.prices.priceType',
                'offers.stocks.warehouse',
                'analogues' => fn ($q) => $q->where('is_active', true),
                'analogues.offers.product',
                'analogues.offers.prices.priceType',
                'analogues.offers.stocks.warehouse',
                'variants',
                'components.offers.prices',
                'manufacturer',
                'customAttributes',
            ])
            ->findOrFail($id);
    }
}
