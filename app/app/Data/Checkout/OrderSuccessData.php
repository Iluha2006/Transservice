<?php

declare(strict_types=1);

namespace App\Data\Checkout;

use App\Models\Order;
use GeekCo\CommerceJson\Enums\DeliveryMethodEnum;
use Spatie\LaravelData\Data;

final class OrderSuccessData extends Data
{
    public function __construct(
        public readonly string $id,
        public readonly string $number,
        public readonly string $status,
        public readonly string $status_name,
        public readonly ?string $created_at,
        public readonly string $customer_name,
        public readonly string $customer_phone,
        public readonly string $customer_email,
        public readonly ?string $delivery_address,
        public readonly ?string $comment,
        public readonly float $total,
        /** @var OrderSuccessItemData[] */
        public readonly array $items,
        public readonly ?DeliverySuccessData $delivery = null,
    ) {}

    public static function fromOrder(Order $order): self
    {
        $items = [];
        foreach ($order->items as $item) {
            $items[] = new OrderSuccessItemData(
                product_name: $item->product_name,
                product_code: $item->product_code,
                quantity: (float) $item->quantity,
                price_amount: (float) $item->price_amount,
                total_amount: (float) $item->total_amount,
            );
        }

        $deliveryAddress = $order->delivery_address_full;

        if ($order->delivery_type === DeliveryMethodEnum::Pickup->value && $order->pickupPoint) {
            $deliveryAddress = $order->pickupPoint->address;
        }

        return new self(
            id: $order->id,
            number: $order->number,
            status: $order->status->value,
            status_name: $order->status->getLocalizedName(app()->getLocale()),
            created_at: $order->created_at?->format('d.m.Y H:i'),
            customer_name: $order->customer_name,
            customer_phone: $order->customer_phone,
            customer_email: $order->customer_email,
            delivery_address: $deliveryAddress,
            comment: $order->comment,
            total: (float) $order->totals_total_amount,
            items: $items,
            delivery: DeliverySuccessData::fromOrder($order),
        );
    }
}
