<?php

declare(strict_types=1);

namespace App\Handlers\Commands\Order;

use App\Commands\Order\PlaceOrderCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Models\Order;
use App\Repositories\CartRepository;
use App\Repositories\OrderRepository;
use App\Support\CartCache;
use GeekCo\CommerceJson\Enums\CurrencyEnum;
use GeekCo\CommerceJson\Enums\DeliveryMethodEnum;
use GeekCo\CommerceJson\Enums\DocumentTypeEnum;
use GeekCo\CommerceJson\Enums\OrderStatusEnum;
use GeekCo\CommerceJson\Repositories\CounterpartyRepository;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

final class PlaceOrderHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly CartRepository $cartRepository,
        private readonly CounterpartyRepository $counterpartyRepository,
        private readonly OrderRepository $orderRepository,
    ) {}

    protected function execute(CommandInterface $command): Order
    {
        assert($command instanceof PlaceOrderCommand);

        $user = $command->getUser();
        $checkout = $command->checkoutData;

        $cart = $this->cartRepository->findForUser($user->id);

        if (! $cart || $cart->items->isEmpty()) {
            throw new \RuntimeException('Корзина пуста');
        }

        $cart->load(['items.offer.product']);

        return DB::transaction(function () use ($user, $checkout, $cart) {
            if ($user->counterparty_id === null) {
                throw new \RuntimeException('Заказ можно оформить только после активации аккаунта и привязки контрагента.');
            }

            $this->counterpartyRepository->findOrFail($user->counterparty_id);
            $subtotal = (float) $cart->items->sum(fn ($item) => $item->price_amount * $item->quantity);

            $order = $this->orderRepository->create([
                'number' => $this->generateOrderNumber(),
                'status' => OrderStatusEnum::New,
                'document_type' => DocumentTypeEnum::Order,
                'base_currency' => CurrencyEnum::RUB,
                'counterparty_id' => $user->counterparty_id,
                'customer_name' => $checkout->name,
                'customer_phone' => $checkout->phone,
                'customer_email' => $checkout->email,
                'delivery_type' => DeliveryMethodEnum::Courier->value,
                'delivery_address_full' => $checkout->delivery_address,
                'comment' => $checkout->comment,
                'totals_subtotal_amount' => $subtotal,
                'totals_subtotal_currency' => CurrencyEnum::RUB,
                'totals_total_amount' => $subtotal,
                'totals_total_currency' => CurrencyEnum::RUB,
            ]);

            foreach ($cart->items as $cartItem) {
                $offer = $cartItem->offer;
                $product = $offer->product;

                $order->items()->create([
                    'product_id' => $product?->id ?? Str::uuid()->toString(),
                    'product_name' => $product?->name ?? 'Товар',
                    'product_code' => $product?->code,
                    'quantity' => $cartItem->quantity,
                    'price_amount' => (float) $cartItem->price_amount,
                    'price_currency' => CurrencyEnum::RUB,
                    'total_amount' => (float) ($cartItem->price_amount * $cartItem->quantity),
                    'total_currency' => CurrencyEnum::RUB,
                ]);
            }

            $this->cartRepository->clearCart($cart);

            CartCache::forget($user->id);

            return $order->fresh();
        });
    }

    private function generateOrderNumber(): string
    {
        $date = now()->format('Ymd');
        $random = strtoupper(Str::random(6));

        return "TS-{$date}-{$random}";
    }
}
