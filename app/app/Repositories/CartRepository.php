<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Cart;
use App\Models\CartItem;
use GeekCo\CommerceJson\Enums\CurrencyEnum;
use GeekCo\CommerceJson\Models\Offer;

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

    public function addOffer(Cart $cart, Offer $offer, int $quantity = 1): CartItem
    {
        $existing = $cart->items()->where('offer_id', $offer->id)->first();

        if ($existing) {
            $existing->increment('quantity', $quantity);

            return $existing->fresh();
        }

        $price = $offer->prices()
            ->join('price_types', 'price_types.id', '=', 'offer_prices.price_type_id')
            ->where('price_types.is_default', true)
            ->select('offer_prices.*')
            ->first() ?? $offer->prices()->orderBy('created_at')->first();

        return $cart->items()->create([
            'offer_id' => $offer->id,
            'quantity' => $quantity,
            'price_amount' => $price?->price_amount ?? 0,
            'price_currency' => $price?->price_currency ?? CurrencyEnum::RUB->value,
        ]);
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
        return $cart->load('items');
    }

    public function freshWithItems(Cart $cart): Cart
    {
        return $cart->fresh()->load(['items' => fn ($q) => $q->orderBy('id')]);
    }

    public function count(Cart $cart): int
    {
        return (int) $cart->items()->sum('quantity');
    }
}
