<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Data\Checkout\CheckoutData;
use App\Services\CartService;
use App\Services\CheckoutService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CheckoutController extends Controller
{
    public function __construct(
        private readonly CartService $cartService,
        private readonly CheckoutService $checkoutService,
    ) {}

    public function __invoke(Request $request, CheckoutData $data): JsonResponse
    {
        $cart = $this->cartService->getCart(
            userId: $request->user()->id,
            sessionId: null,
        );

        if (! $cart || $cart->items->isEmpty()) {
            return response()->json([
                'error' => [
                    'code' => 'CART_EMPTY',
                    'message' => 'Cannot checkout with an empty cart. Add items first.',
                ],
            ], 422);
        }

        $order = $this->checkoutService->checkout($request->user(), $cart, $data);

        return response()->json([
            'message' => 'Order placed successfully',
            'order' => [
                'id' => $order->id,
                'number' => $order->number,
                'status' => $order->status->value,
                'total_amount' => (float) $order->totals_total_amount,
                'total_currency' => $order->totals_total_currency->value,
            ],
        ], 201);
    }
}
