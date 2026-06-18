<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Commands\Order\PlaceOrderCommand;
use App\Data\Checkout\CheckoutData;
use App\Models\Order;
use App\Queries\Cart\GetCartQuery;
use App\Support\CartCache;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Illuminate\Bus\Dispatcher;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function __construct(
        private readonly Dispatcher $commandBus,
        private readonly QueryBusInterface $queryBus,
    ) {}

    public function index(Request $request): Response|RedirectResponse
    {
        $user = $request->user();

        if ($user->counterparty_id === null) {
            return Inertia::render('Checkout/Index', [
                'activationRequired' => true,
            ]);
        }

        $userId = $user->id;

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

        if (! $cartData || count($cartData['items']) === 0) {
            return redirect()->route('cart.index');
        }

        return Inertia::render('Checkout/Index', [
            'cart' => $cartData,
            'user' => [
                'name' => $user->name,
                'lastname' => $user->lastname,
                'phone' => $user->phone,
                'email' => $user->email,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $checkoutData = CheckoutData::from($request);

        try {
            $order = $this->commandBus->dispatch(new PlaceOrderCommand(
                user: $request->user(),
                checkoutData: $checkoutData,
            ));
        } catch (\RuntimeException $e) {
            if ($request->user()->counterparty_id === null) {
                return redirect()->route('checkout.index');
            }

            return redirect()->back()
                ->withInput()
                ->withErrors(['cart' => $e->getMessage()]);
        }

        return redirect()->route('checkout.success', ['order' => $order->id]);
    }

    public function success(Request $request, Order $order): Response
    {
        $user = $request->user();

        if ($user->counterparty_id === null
            || (string) $order->counterparty_id !== (string) $user->counterparty_id) {
            abort(403);
        }

        $order->load('items');

        return Inertia::render('Checkout/Success', [
            'order' => [
                'id' => $order->id,
                'number' => $order->number,
                'status' => $order->status->value,
                'status_name' => $order->status->getLocalizedName(app()->getLocale()),
                'created_at' => $order->created_at?->format('d.m.Y H:i'),
                'customer_name' => $order->customer_name,
                'customer_phone' => $order->customer_phone,
                'customer_email' => $order->customer_email,
                'delivery_address' => $order->delivery_address_full,
                'comment' => $order->comment,
                'items' => $order->items->map(fn ($item) => [
                    'product_name' => $item->product_name,
                    'product_code' => $item->product_code,
                    'quantity' => (float) $item->quantity,
                    'price_amount' => (float) $item->price_amount,
                    'total_amount' => (float) $item->total_amount,
                ]),
                'total' => (float) $order->totals_total_amount,
            ],
        ]);
    }
}
