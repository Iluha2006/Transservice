<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Data\Cart\AddOfferData;
use App\Data\Cart\CartData;
use App\Models\CartItem;
use App\Services\CartService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class CartController extends Controller
{
    public function __construct(
        private readonly CartService $cartService,
    ) {}

    public function index(Request $request): JsonResponse
    {
        $cart = $this->cartService->getCart(
            userId: $request->user()->id,
            sessionId: null,
        );

        if (! $cart) {
            return response()->json((new CartData(items: [], total: 0, count: 0))->toArray());
        }

        return response()->json(CartData::fromModel($cart)->toArray());
    }

    public function add(Request $request, AddOfferData $data): JsonResponse
    {
        $cart = $this->cartService->addOffer(
            userId: $request->user()->id,
            sessionId: null,
            offerId: $data->offer_id,
            quantity: $data->quantity,
        );

        return response()->json([
            'message' => 'Item added to cart',
            'count' => $cart->items->sum('quantity'),
            'total' => $cart->total,
        ]);
    }

    public function update(Request $request, CartItem $cartItem): JsonResponse
    {
        Gate::authorize('update', $cartItem->cart);

        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:1', 'max:99'],
        ]);

        $item = $this->cartService->updateItemQuantity($cartItem, (int) $validated['quantity']);

        return response()->json([
            'message' => 'Quantity updated',
            'subtotal' => $item->subtotal,
        ]);
    }

    public function remove(Request $request, CartItem $cartItem): JsonResponse
    {
        Gate::authorize('delete', $cartItem->cart);

        $this->cartService->removeItem($cartItem);

        return response()->json(['message' => 'Item removed from cart']);
    }
}
