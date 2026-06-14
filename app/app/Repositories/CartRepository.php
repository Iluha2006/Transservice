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

    public function findForSession(string $sessionId): ?Cart
    {
        return Cart::where('session_id', $sessionId)->first();
    }

    public function createForSession(string $sessionId): Cart
    {
        return Cart::create(['session_id' => $sessionId]);
    }

    public function addOffer(Cart $cart, Offer $offer, int $quantity = 1): CartItem
    {
        $existing = $cart->items()->where('offer_id', $offer->id)->first();

        if ($existing) {
            $existing->increment('quantity', $quantity);

            return $existing->fresh();
        }

        $price = $offer->prices()
            ->whereHas('priceType', fn ($q) => $q->where('is_default', true))
            ->first() ?? $offer->prices()->orderBy('created_at')->first();

        return $cart->items()->create([
            'offer_id' => $offer->id,
            'quantity' => $quantity,
            'price_amount' => $price?->price_amount ?? 0,
            'price_currency' => $price?->price_currency ?? CurrencyEnum::RUB->value,
        ]);
    }

    public function updateQuantity(CartItem $item, int $quantity): CartItem
    {
        $item->update(['quantity' => max(1, $quantity)]);

        return $item->fresh();
    }

    public function removeItem(CartItem $item): bool
    {
        return (bool) $item->delete();
    }

    public function clearCart(Cart $cart): void
    {
        $cart->items()->delete();
    }

    public function count(Cart $cart): int
    {
        return (int) $cart->items()->sum('quantity');
    }
}
