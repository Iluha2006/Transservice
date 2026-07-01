<?php

declare(strict_types=1);

namespace App\Handlers\Queries\Product;

use App\Data\Product\GetFilteredProductsQueryData;
use App\Data\Product\ProductData;
use App\Queries\Product\GetFilteredProductsQuery;
use App\Repositories\ProductRepository;
use App\Services\OfferDataBuilder;
use GeekCo\CommerceJson\Enums\CurrencyEnum;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Models\Product;
use GeekCo\CommerceJson\Queries\QueryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use InvalidArgumentException;

final readonly class GetFilteredProductsHandler implements QueryHandlerInterface
{
    public function __construct(
        private ProductRepository $repository,
        private OfferDataBuilder $offerDataBuilder,
    ) {}

    public function handle(QueryInterface $query): LengthAwarePaginator
    {
        if (! $query instanceof GetFilteredProductsQuery) {
            throw new InvalidArgumentException(sprintf(
                'Expected %s, got %s',
                GetFilteredProductsQuery::class,
                $query::class,
            ));
        }

        $data = new GetFilteredProductsQueryData(
            sort_by: $query->sort_by,
            sort_dir: $query->sort_dir,
            price_min: $query->price_min,
            price_max: $query->price_max,
            category_id: $query->category_id,
            partner_id: $query->partner_id,
            warehouse_id: $query->warehouse_id,
            perPage: $query->perPage,
        );

        $paginator = $this->repository->getFilteredProducts($data);

        $paginator->getCollection()->transform(fn (Product $product) => new ProductData(
            id: $product->id,
            offer_id: $product->first_offer_id,
            name: $product->name,
            article: $product->code,
            supplier: $product->manufacturer_brand,
            price: $product->min_price !== null ? (float) $product->min_price : 0,
            stock: $product->total_stock !== null ? (int) $product->total_stock : 0,
            delivery_days: (int) config('shop.default_delivery_days', 3),
            currency: CurrencyEnum::RUB->value,
            unit_short_name: $product->unit_short_name,
            offers: $this->offerDataBuilder->buildProductOffersOnly($product),
        ));

        return $paginator;
    }
}
