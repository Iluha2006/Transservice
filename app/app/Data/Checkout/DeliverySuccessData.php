<?php

declare(strict_types=1);

namespace App\Data\Checkout;

use App\Models\Order;
use GeekCo\CommerceJson\Enums\DeliveryMethodEnum;
use Spatie\LaravelData\Data;

final class DeliverySuccessData extends Data
{
    public function __construct(
        public readonly ?string $delivery_address,
        public readonly ?string $delivery_type = null,
        public readonly ?string $delivery_type_label = null,
        public readonly ?string $pickup_point_name = null,
        public readonly ?string $pickup_point_address = null,
        public readonly ?string $transport_delivery_method = null,
        public readonly ?string $transport_delivery_method_label = null,
        public readonly ?string $transport_company_name = null,
    ) {}

    public static function fromOrder(Order $order): self
    {
        $deliveryType = $order->delivery_type;

        if ($deliveryType === DeliveryMethodEnum::Pickup->value) {
            $pickupPoint = $order->pickupPoint;

            return new self(
                delivery_address: $pickupPoint?->address,
                delivery_type: DeliveryMethodEnum::Pickup->value,
                delivery_type_label: 'Самовывоз',
                pickup_point_name: $pickupPoint?->name,
                pickup_point_address: $pickupPoint?->address,
            );
        }

        if ($deliveryType === DeliveryMethodEnum::TransportCompany->value) {
            $deliveryMethod = $order->delivery_details['transport_delivery_method'] ?? '';
            $methodLabel = $deliveryMethod === 'door' ? 'До двери' : 'До терминала';

            return new self(
                delivery_address: $order->delivery_address_full,
                delivery_type: DeliveryMethodEnum::TransportCompany->value,
                delivery_type_label: 'Транспортная компания',
                transport_delivery_method: $deliveryMethod,
                transport_delivery_method_label: $methodLabel,
                transport_company_name: $order->transportCompany?->name,
            );
        }

        return new self(
            delivery_address: $order->delivery_address_full,
        );
    }
}
