<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Cart;
use App\Models\CartItem;
use GeekCo\CommerceJson\Enums\CurrencyEnum;
use GeekCo\CommerceJson\Models\Offer;
use GeekCo\CommerceJson\Repositories\PriceTypeRepository;

class CartRepository
{
    public function findOrCreateForUser(int $userId): Cart
    {
        return Cart::firstOrCreate(
            ['user_id' => $userId],
        );
    }

    public function findForUser(int $userId): ?Cart
    {
        return Cart::where('user_id', $userId)->first();
    }

    public function addOffer(Cart $cart, Offer $offer, int $quantity = 1, ?string $warehouseId = null): CartItem
    {
        $existing = $cart->items()
            ->where('offer_id', $offer->id)
            ->where('warehouse_id', $warehouseId)
            ->first();

        if ($existing) {
            $existing->increment('quantity', $quantity);

            return $existing->fresh();
        }

        $price = $this->resolveOfferPrice($offer);

        $item = $cart->items()->create([
            'offer_id' => $offer->id,
            'warehouse_id' => $warehouseId,
            'quantity' => $quantity,
            'price_amount' => $price?->price_amount ?? 0,
            'price_currency' => $price?->price_currency ?? CurrencyEnum::RUB->value,
        ]);

        return $item;
    }

    public function clearCart(Cart $cart): void
    {
        $cart->items()->delete();
    }

    public function deleteCart(Cart $cart): void
    {
        $cart->delete();
    }

    public function loadItems(Cart $cart): Cart
    {
        return $cart->load(['items' => fn ($q) => $q->orderBy('id')]);
    }

    public function freshWithItems(Cart $cart): Cart
    {
        return $cart->fresh()->load(['items' => fn ($q) => $q->orderBy('id')]);
    }

    public function count(Cart $cart): int
    {
        return (int) $cart->items()->sum('quantity');
    }

    /** @return array{items: array, total: float, count: int} */
    public function buildCartData(Cart $cart): array
    {
        $items = $cart->items->map(fn (CartItem $item) => $this->buildItem($item))->values()->all();

        return [
            'items' => $items,
            'total' => $cart->items->sum(fn (CartItem $item) => $item->price_amount * $item->quantity),
            'count' => $cart->items->sum('quantity'),
        ];
    }

    /** @return array{id: int, offer_id: string, warehouse_id: string|null, quantity: int, price_amount: float, price_currency: string, subtotal: float, product: array|null, stock: int, brand: string|null, warehouse: string|null} */
    private function buildItem(CartItem $item): array
    {
        $offer = $item->relationLoaded('offer') ? $item->offer : null;

        $stock = 0;
        $brand = null;
        $product = null;
        $warehouse = null;

        if ($item->relationLoaded('warehouse') && $item->warehouse) {
            $warehouse = $item->warehouse->name;
        }

        if ($offer) {
            if ($offer->relationLoaded('stocks')) {
                $stocks = $offer->stocks;

                if ($item->warehouse_id) {
                    $stocks = $stocks->where('warehouse_id', $item->warehouse_id);
                }

                $stock = (int) $stocks->sum(fn ($s) => $s->quantity - ($s->quantity_reserved ?? 0));

                if ($warehouse === null) {
                    $targetStock = $stocks->first();
                    $warehouse = $targetStock?->warehouse?->name;
                }
            }

            if ($offer->relationLoaded('product') && $offer->product) {
                $p = $offer->product;
                $brand = $p->manufacturer_brand;
                $product = [
                    'id' => $p->id,
                    'name' => $p->name,
                    'code' => $p->code,
                ];
            }
        }

        return [
            'id' => $item->id,
            'offer_id' => $item->offer_id,
            'warehouse_id' => $item->warehouse_id,
            'quantity' => $item->quantity,
            'price_amount' => (float) $item->price_amount,
            'price_currency' => $item->price_currency instanceof CurrencyEnum
                ? $item->price_currency->value
                : $item->price_currency,
            'subtotal' => $item->subtotal,
            'product' => $product,
            'stock' => $stock,
            'brand' => $brand,
            'warehouse' => $warehouse,
        ];
    }

    private function resolveOfferPrice(Offer $offer): mixed
    {
        $defaultPriceTypeId = $this->getDefaultPriceTypeId();

        if ($defaultPriceTypeId) {
            $price = $offer->prices()
                ->where('price_type_id', $defaultPriceTypeId)
                ->first();

            if ($price) {
                return $price;
            }
        }

        return $offer->prices()
            ->join('price_types', 'price_types.id', '=', 'offer_prices.price_type_id')
            ->where('price_types.is_default', true)
            ->select('offer_prices.*')
            ->first() ?? $offer->prices()->orderBy('created_at')->first();
    }

    private function getDefaultPriceTypeId(): ?string
    {
        /** @var PriceTypeRepository $repository */
        $repository = app(PriceTypeRepository::class);

        return $repository->all()->firstWhere('is_default', true)?->id;
    }
}
