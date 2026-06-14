<?php

namespace App\Http\Resources;

use GeekCo\CommerceJson\Enums\CurrencyEnum;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $offer = $this->offers->first();

        $price = 0;
        $currency = CurrencyEnum::RUB;
        if ($offer && $offer->prices) {
            $offerPrice = $offer->prices->first();
            $price = $offerPrice?->price_amount ?? 0;
            $currency = $offerPrice?->price_currency ?? CurrencyEnum::RUB;
        }

        $stock = 0;
        if ($offer && $offer->stocks) {
            $stock = $offer->stocks->sum('quantity');
        }

        return [
            'id' => $this->id,
            'offer_id' => $offer?->id,
            'name' => $this->name,
            'article' => $this->code,
            'supplier' => $this->manufacturer_brand,
            'price' => (float) $price,
            'stock' => (int) $stock,
            'delivery_days' => 3,
            'currency' => $currency->value,
        ];
    }
}
