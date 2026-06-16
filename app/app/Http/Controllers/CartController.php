<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Commands\Cart\AddOfferCommand;
use App\Commands\Cart\ClearCartCommand;
use App\Commands\Cart\RemoveCartItemCommand;
use App\Commands\Cart\UpdateCartItemCommand;
use App\Models\CartItem;
use App\Queries\Cart\GetCartQuery;
use App\Support\CartCache;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Illuminate\Bus\Dispatcher;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function __construct(
        private readonly Dispatcher $commandBus,
        private readonly QueryBusInterface $queryBus,
    ) {}

    public function index(Request $request): Response
    {
        $userId = $request->user()->id;

        $cartData = CartCache::get($userId);

        if ($cartData === null) {
            $cart = $this->queryBus->ask(new GetCartQuery(
                userId: $userId,
                loadRelations: true,
            ));

            if ($cart) {
                $cartData = CartCache::buildCartData($cart);
                CartCache::put($userId, $cartData);
            }
        }

        return Inertia::render('Cart/ProductCart', [
            'cart' => $cartData,
        ]);
    }

    public function add(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'offer_id' => ['required', 'string', 'uuid'],
            'quantity' => ['required', 'integer', 'min:1', 'max:99'],
        ]);

        $this->commandBus->dispatch(new AddOfferCommand(
            userId: $request->user()->id,
            offerId: $validated['offer_id'],
            quantity: (int) $validated['quantity'],
        ));

        return redirect()->back();
    }

    public function update(Request $request, CartItem $cartItem): RedirectResponse
    {
        Gate::authorize('update', $cartItem->cart);

        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:1', 'max:99'],
        ]);

        $this->commandBus->dispatch(new UpdateCartItemCommand(
            cartItemId: $cartItem->id,
            quantity: (int) $validated['quantity'],
        ));

        return redirect()->back();
    }

    public function remove(Request $request, CartItem $cartItem): RedirectResponse
    {
        Gate::authorize('update', $cartItem->cart);

        $this->commandBus->dispatch(new RemoveCartItemCommand(
            cartItemId: $cartItem->id,
        ));

        return redirect()->back();
    }

    public function clear(Request $request): RedirectResponse
    {
        $cart = $this->queryBus->ask(new GetCartQuery(
            userId: $request->user()->id,
        ));

        if ($cart) {
            $this->commandBus->dispatch(new ClearCartCommand(cart: $cart));
        }

        return redirect()->back();
    }
}
