<?php

declare(strict_types=1);

namespace App\Services;

use App\Data\Product\OfferItemData;
use App\Data\Product\PriceTypeData;
use GeekCo\CommerceJson\Models\Offer;
use GeekCo\CommerceJson\Models\Product;
use GeekCo\CommerceJson\Models\Stock;

class OfferDataBuilder
{
    /** @return OfferItemData[] */
    public function buildOffers(Product $product): array
    {
        $offers = [];

        foreach ($product->offers as $offer) {
            if ($offer->prices->isNotEmpty()) {
                array_push($offers, ...$this->flattenOffer($offer));
            }
        }

        foreach ($product->analogues as $analogue) {
            foreach ($analogue->offers as $offer) {
                if ($offer->prices->isNotEmpty()) {
                    array_push($offers, ...$this->flattenOffer($offer));
                }
            }
        }

        return $offers;
    }

    /** @return OfferItemData[] */
    public function buildProductOffersOnly(Product $product): array
    {
        $offers = [];

        foreach ($product->offers as $offer) {
            if ($offer->prices->isNotEmpty()) {
                array_push($offers, ...$this->flattenOffer($offer));
            }
        }

        return $offers;
    }

    /** @return OfferItemData[] */
    private function flattenOffer(Offer $offer): array
    {
        if ($offer->stocks->isEmpty()) {
            return [$this->mapOffer($offer, null)];
        }

        return $offer->stocks
            ->map(fn (Stock $stock) => $this->mapOffer($offer, $stock))
            ->values()
            ->all();
    }

    private function mapOffer(Offer $offer, ?Stock $stock): OfferItemData
    {
        $price = $offer->prices->first();

        $amount = (float) ($price?->price_with_discount_amount ?? $price?->price_amount ?? 0);
        $discountPercent = $price !== null && $price->discount_percent !== null
            ? (int) round((float) $price->discount_percent)
            : null;

        $stockQty = 0;
        if ($stock !== null) {
            $stockQty = (int) ((float) ($stock->quantity ?? 0) - (float) ($stock->quantity_reserved ?? 0));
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
            warehouse_id: $stock?->warehouse_id,
            warehouse_city: $stock?->warehouse?->address_city,
            is_promo: $discountPercent !== null && $discountPercent > 0,
            discount_percent: $discountPercent,
            original_price: $discountPercent !== null && $discountPercent > 0
                ? (float) ($price?->price_amount ?? 0)
                : null,
            price_type: $priceType,
            min_quantity: $price !== null && $price->min_quantity !== null
                ? (float) $price->min_quantity
                : null,
            unit_short_name: $price?->unit_short_name,
        );
    }
}
