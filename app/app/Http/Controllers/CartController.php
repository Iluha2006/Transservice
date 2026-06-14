<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Data\Cart\CartData;
use App\Models\CartItem;
use App\Services\CartService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function __construct(
        private readonly CartService $cartService,
    ) {}

    public function index(Request $request): Response
    {
        $cart = $this->cartService->getCart(
            userId: $request->user()?->id,
            sessionId: $request->session()->getId(),
        );

        return Inertia::render('Cart/ProductCart', [
            'cart' => $cart ? CartData::fromModel($cart) : null,
        ]);
    }

    public function add(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'offer_id' => ['required', 'string', 'uuid'],
            'quantity' => ['required', 'integer', 'min:1', 'max:99'],
        ]);

        $this->cartService->addOffer(
            userId: $request->user()->id,
            sessionId: null,
            offerId: $validated['offer_id'],
            quantity: (int) $validated['quantity'],
        );

        return redirect()->back();
    }

    public function update(Request $request, CartItem $cartItem): RedirectResponse
    {
        Gate::authorize('update', $cartItem->cart);

        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:1', 'max:99'],
        ]);

        $this->cartService->updateItemQuantity($cartItem, (int) $validated['quantity']);

        return redirect()->back();
    }

    public function remove(Request $request, CartItem $cartItem): RedirectResponse
    {
        Gate::authorize('delete', $cartItem->cart);

        $this->cartService->removeItem($cartItem);

        return redirect()->back();
    }

    public function clear(Request $request): RedirectResponse
    {
        $cart = $this->cartService->getCart(
            userId: $request->user()?->id,
            sessionId: $request->session()->getId(),
        );

        if ($cart) {
            $this->cartService->clearCart($cart);
        }

        return redirect()->back();
    }
}
