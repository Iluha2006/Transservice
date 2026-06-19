<?php

declare(strict_types=1);

namespace App\Handlers\Queries\Product;

use App\Data\Product\CustomAttributeData;
use App\Data\Product\ManufacturerData;
use App\Data\Product\OfferItemData;
use App\Data\Product\PriceTypeData;
use App\Data\Product\ProductComponentData;
use App\Data\Product\ProductDetailData;
use App\Data\Product\ProductSpecData;
use App\Data\Product\ProductVariantData;
use App\Data\Product\RecommendationData;
use App\Data\Product\WarehouseStockData;
use App\Queries\Product\GetProductDetailQuery;
use App\Repositories\ProductDetailRepository;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Models\Offer;
use GeekCo\CommerceJson\Models\Product;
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
            dimensions_length: $product->dimensions_length !== null ? (float) $product->dimensions_length : null,
            dimensions_width: $product->dimensions_width !== null ? (float) $product->dimensions_width : null,
            dimensions_height: $product->dimensions_height !== null ? (float) $product->dimensions_height : null,
            unit_short_name: $product->unit_short_name,
            oem_numbers: $this->getOemNumbers($product),
            tax_rate: $product->tax_rate !== null ? (float) $product->tax_rate : null,
            manufacturer: $this->buildManufacturer($product),
            variants: $this->buildVariants($product),
            components: $this->buildComponents($product),
            custom_attributes: $this->buildCustomAttributes($product),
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
                unit: $pv->propertyDefinition->unit,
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
        $warehouseStocks = [];
        foreach ($offer->stocks as $s) {
            $qty = (int) ((float) ($s->quantity ?? 0) - (float) ($s->quantity_reserved ?? 0));
            $stockQty += $qty;
            if ($s->warehouse && $qty > 0) {
                $warehouseStocks[] = new WarehouseStockData(
                    warehouse_name: $s->warehouse->name,
                    warehouse_city: $s->warehouse->address_city,
                    quantity: max(0, $qty),
                );
            }
        }

        $priceType = null;
        if ($price !== null && $price->priceType !== null) {
            $priceType = new PriceTypeData(
                id: $price->priceType->id,
                name: $price->priceType->name,
                currency: $price->priceType->currency?->value,
                description: $price->priceType->description,
                is_default: $price->priceType->is_default ?? false,
            );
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
            price_type: $priceType,
            min_quantity: $price !== null && $price->min_quantity !== null
                ? (float) $price->min_quantity
                : null,
            warehouse_stocks: $warehouseStocks,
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

    private function buildManufacturer(Product $product): ?ManufacturerData
    {
        $m = $product->manufacturer;

        if ($m === null) {
            return null;
        }

        return new ManufacturerData(
            name: $m->name,
            short_name: $m->short_name,
            inn: $m->inn,
            kpp: $m->kpp,
            ogrn: $m->ogrn,
            legal_address_full: $m->legal_address_full,
            country: $m->legal_address_country,
        );
    }

    /** @return ProductVariantData[] */
    private function buildVariants(Product $product): array
    {
        return $product->variants
            ->filter(fn ($v) => $v->is_active ?? true)
            ->map(fn ($v) => new ProductVariantData(
                id: $v->id,
                name: $v->name,
                code: $v->code,
                barcode: $v->barcode,
            ))
            ->values()
            ->all();
    }

    /** @return ProductComponentData[] */
    private function buildComponents(Product $product): array
    {
        return $product->components
            ->map(fn (Product $component) => new ProductComponentData(
                id: $component->id,
                name: $component->name,
                article: $component->code,
                quantity: (float) ($component->pivot?->getAttribute('quantity') ?? 1),
            ))
            ->values()
            ->all();
    }

    /** @return CustomAttributeData[] */
    private function buildCustomAttributes(Product $product): array
    {
        return $product->customAttributes
            ->map(fn ($attr) => new CustomAttributeData(
                key: $attr->key,
                value: $attr->value_string ?? (string) ($attr->value_number ?? $attr->value_boolean ?? ''),
            ))
            ->values()
            ->all();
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
            ))
            ->values()
            ->all();
    }
}
