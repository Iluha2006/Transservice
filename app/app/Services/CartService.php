<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Cart;
use App\Models\CartItem;
use App\Repositories\CartRepository;
use GeekCo\CommerceJson\Repositories\OfferRepository;
use Illuminate\Support\Facades\DB;

class CartService
{
    public function __construct(
        private readonly CartRepository $repository,
        private readonly OfferRepository $offerRepository,
    ) {}

    public function getCart(?int $userId, ?string $sessionId): ?Cart
    {
        if ($userId) {
            $cart = $this->repository->findForUser($userId);
        } elseif ($sessionId) {
            $cart = $this->repository->findForSession($sessionId);
        } else {
            return null;
        }

        return $cart?->load(['items' => fn ($q) => $q->orderBy('id'), 'items.offer.stocks', 'items.offer.product.images']);
    }

    public function addOffer(?int $userId, ?string $sessionId, string $offerId, int $quantity = 1): Cart
    {
        $offer = $this->offerRepository->findOrFail($offerId);

        $cart = $this->resolveCart($userId, $sessionId);

        $this->repository->addOffer($cart, $offer, $quantity);

        return $cart->fresh()->load(['items' => fn ($q) => $q->orderBy('id'), 'items.offer.stocks', 'items.offer.product.images']);
    }

    public function updateItemQuantity(CartItem $item, int $quantity): CartItem
    {
        return $this->repository->updateQuantity($item, $quantity);
    }

    public function removeItem(CartItem $item): void
    {
        $this->repository->removeItem($item);
    }

    public function clearCart(Cart $cart): void
    {
        $this->repository->clearCart($cart);
    }

    public function mergeGuestCart(string $sessionId, int $userId): Cart
    {
        return DB::transaction(function () use ($sessionId, $userId) {
            $guestCart = $this->repository->findForSession($sessionId);
            $userCart = $this->repository->findOrCreateForUser($userId);

            if (! $guestCart) {
                return $userCart;
            }

            $guestCart->load('items');

            foreach ($guestCart->items as $guestItem) {
                $existing = $userCart->items()->where('offer_id', $guestItem->offer_id)->first();

                if ($existing) {
                    $existing->increment('quantity', $guestItem->quantity);
                } else {
                    $guestItem->update(['cart_id' => $userCart->id]);
                }
            }

            $guestCart->delete();

            return $userCart->fresh()->load(['items' => fn ($q) => $q->orderBy('id')]);
        });
    }

    private function resolveCart(?int $userId, ?string $sessionId): Cart
    {
        if ($userId) {
            return $this->repository->findOrCreateForUser($userId);
        }

        $cart = $this->repository->findForSession($sessionId);

        return $cart ?? $this->repository->createForSession($sessionId);
    }
}
