<?php

declare(strict_types=1);

namespace App\Handlers\Queries\Product;

use App\Data\Product\OfferItemData;
use App\Data\Product\ProductDetailData;
use App\Data\Product\ProductImageData;
use App\Data\Product\ProductSpecData;
use App\Data\Product\RecommendationData;
use App\Queries\Product\GetProductDetailQuery;
use App\Repositories\ProductDetailRepository;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Models\Offer;
use GeekCo\CommerceJson\Models\Product;
use GeekCo\CommerceJson\Models\ProductImage;
use GeekCo\CommerceJson\Queries\QueryInterface;

final readonly class GetProductDetailHandler implements QueryHandlerInterface
{
    public function __construct(
        private ProductDetailRepository $repository,
    ) {}

    public function handle(QueryInterface $query): mixed
    {
        assert($query instanceof GetProductDetailQuery);

        $product = $this->repository->findWithDetail($query->id);

        $offers = $this->buildOffers($product);
        $priceData = $this->getBestPrice($offers);
        $stockTotal = $this->getTotalStock($product);

        return new ProductDetailData(
            id: $product->id,
            name: $product->name,
            article: $product->code,
            brand: $product->manufacturer_brand,
            description: $product->description,
            price: $priceData['price'],
            original_price: $priceData['original_price'],
            discount_percent: $priceData['discount_percent'],
            in_stock: $stockTotal > 0,
            stock_quantity: $stockTotal,
            category_name: $product->category?->name,
            country: $product->manufacturer_country,
            weight: $product->weight !== null ? (float) $product->weight : null,
            oem_numbers: $this->getOemNumbers($product),
            images: $product->images->map(fn (ProductImage $img) => new ProductImageData(
                url: $img->url,
                alt: $img->alt,
                is_main: (bool) $img->is_main,
                sort: (int) $img->sort,
            ))->values()->all(),
            specs: $this->buildSpecs($product),
            offers: $offers,
            recommendations: $this->buildRecommendations($product),
            offers_total: count($offers),
        );
    }

    /** @return ProductSpecData[] */
    private function buildSpecs(Product $product): array
    {
        return $product->propertyValues
            ->filter(fn ($pv) => $pv->propertyDefinition !== null)
            ->map(fn ($pv) => new ProductSpecData(
                name: $this->resolvePropertyName($pv->propertyDefinition->name),
                value: $pv->value_string ?? (string) ($pv->value_number ?? $pv->value_boolean ?? ''),
            ))
            ->values()
            ->all();
    }

    private function resolvePropertyName(array|string $name): string
    {
        if (is_string($name)) {
            return $name;
        }

        return $name['ru'] ?? $name['en'] ?? (string) json_encode($name);
    }

    /** @return OfferItemData[] */
    private function buildOffers(Product $product): array
    {
        return $product->offers
            ->filter(fn (Offer $offer) => $offer->prices->isNotEmpty())
            ->map(fn (Offer $offer) => $this->mapOffer($offer))
            ->values()
            ->all();
    }

    private function mapOffer(Offer $offer): OfferItemData
    {
        $price = $offer->prices->first();
        $stock = $offer->stocks->first();

        $amount = (float) ($price?->price_with_discount_amount ?? $price?->price_amount ?? 0);
        $discountPercent = $price !== null && $price->discount_percent !== null
            ? (int) round((float) $price->discount_percent)
            : null;

        $stockQty = 0;
        foreach ($offer->stocks as $s) {
            $stockQty += (int) ((float) ($s->quantity ?? 0) - (float) ($s->quantity_reserved ?? 0));
        }

        return new OfferItemData(
            id: $offer->id,
            brand: $offer->product->manufacturer_brand ?? '',
            article: $offer->product->code ?? '',
            name: $offer->product->name,
            price: $amount,
            stock_quantity: max(0, $stockQty),
            warehouse: $stock?->warehouse?->name,
            is_promo: $discountPercent !== null && $discountPercent > 0,
            discount_percent: $discountPercent,
            original_price: $discountPercent !== null && $discountPercent > 0
                ? (float) ($price?->price_amount ?? 0)
                : null,
        );
    }

    /** @return array{price: ?float, original_price: ?float, discount_percent: ?int} */
    private function getBestPrice(array $offers): array
    {
        $prices = array_map(fn (OfferItemData $o) => $o->price, $offers);

        if (empty($prices)) {
            return ['price' => null, 'original_price' => null, 'discount_percent' => null];
        }

        $minPrice = (float) min($prices);
        $bestOffer = collect($offers)->first(fn (OfferItemData $o) => $o->price === $minPrice);

        return [
            'price' => $minPrice,
            'original_price' => $bestOffer?->original_price,
            'discount_percent' => $bestOffer?->discount_percent,
        ];
    }

    private function getTotalStock(Product $product): int
    {
        $total = 0;

        foreach ($product->offers as $offer) {
            foreach ($offer->stocks as $stock) {
                $total += (int) ((float) ($stock->quantity ?? 0) - (float) ($stock->quantity_reserved ?? 0));
            }
        }

        return max(0, $total);
    }

    private function getOemNumbers(Product $product): ?string
    {
        $oems = $product->propertyValues
            ->filter(fn ($pv) => $pv->propertyDefinition !== null
                && str_contains(
                    strtolower($this->resolvePropertyName($pv->propertyDefinition->name)),
                    'oem',
                ))
            ->pluck('value_string')
            ->filter()
            ->values();

        return $oems->isNotEmpty() ? $oems->implode(', ') : null;
    }

    /** @return RecommendationData[] */
    private function buildRecommendations(Product $product): array
    {
        return $product->analogues
            ->map(fn (Product $analogue) => new RecommendationData(
                id: $analogue->id,
                name: $analogue->name,
                offer_id: $analogue->offers->first()?->id,
                article: $analogue->code,
                brand: $analogue->manufacturer_brand,
                price: (float) ($analogue->offers->first()?->prices->first()?->price_amount ?? 0),
                image: $analogue->images->first()?->url,
            ))
            ->values()
            ->all();
    }
}
