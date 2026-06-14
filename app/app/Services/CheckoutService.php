<?php

declare(strict_types=1);

namespace App\Services;

use App\Data\Checkout\CheckoutData;
use App\Models\Cart;
use App\Models\User;
use GeekCo\CommerceJson\Enums\CurrencyEnum;
use GeekCo\CommerceJson\Enums\DocumentTypeEnum;
use GeekCo\CommerceJson\Enums\OrderStatusEnum;
use GeekCo\CommerceJson\Models\Order;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class CheckoutService
{
    public function __construct(
        private readonly CartService $cartService,
    ) {}

    public function checkout(User $user, Cart $cart, CheckoutData $data): Order
    {
        $cart->loadMissing('items.offer.product');

        return DB::transaction(function () use ($user, $cart, $data) {
            $currency = CurrencyEnum::RUB;

            $customerName = trim(implode(' ', array_filter([
                $user->lastname,
                $user->name,
                $user->patronymic,
            ]))) ?: $user->email;

            $order = Order::create([
                'number' => 'ORD-'.date('Ymd').'-'.Str::upper(Str::random(6)),
                'status' => OrderStatusEnum::New,
                'document_type' => DocumentTypeEnum::Order,
                'base_currency' => $currency,
                'customer_name' => $customerName,
                'customer_phone' => $user->phone,
                'customer_email' => $user->email,
                'delivery_type' => $data->delivery_type,
                'delivery_address_full' => $data->delivery_address,
                'payment_type' => $data->payment_type,
                'comment' => $data->comment,
                'totals_subtotal_amount' => 0,
                'totals_subtotal_currency' => $currency,
                'totals_total_amount' => 0,
                'totals_total_currency' => $currency,
            ]);

            $subtotal = 0;

            foreach ($cart->items as $cartItem) {
                $product = $cartItem->offer?->product;
                $itemTotal = (float) ($cartItem->price_amount * $cartItem->quantity);
                $subtotal += $itemTotal;

                $order->items()->create([
                    'product_id' => $product?->id,
                    'product_name' => $product?->name,
                    'product_code' => $product?->code,
                    'quantity' => $cartItem->quantity,
                    'price_amount' => (float) $cartItem->price_amount,
                    'price_currency' => $cartItem->price_currency ?? $currency,
                    'total_amount' => $itemTotal,
                    'total_currency' => $cartItem->price_currency ?? $currency,
                ]);
            }

            $order->update([
                'totals_subtotal_amount' => $subtotal,
                'totals_total_amount' => $subtotal,
            ]);

            $this->cartService->clearCart($cart);

            Log::channel('orders')->info('Order placed', [
                'order_id' => $order->id,
                'number' => $order->number,
                'user_id' => $user->id,
                'total_amount' => $subtotal,
                'currency' => $currency->value,
                'items_count' => $cart->items->count(),
            ]);

            return $order->fresh('items');
        });
    }
}
