<?php

declare(strict_types=1);

namespace App\Data\Checkout;

use GeekCo\CommerceJson\Enums\DeliveryMethodEnum;
use GeekCo\CommerceJson\Enums\PaymentMethodEnum;
use Spatie\LaravelData\Attributes\Validation\Enum;
use Spatie\LaravelData\Attributes\Validation\Nullable;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Data;

class CheckoutData extends Data
{
    public function __construct(
        #[Nullable, Enum(DeliveryMethodEnum::class)]
        public ?DeliveryMethodEnum $delivery_type = null,
        #[Nullable, StringType]
        public ?string $delivery_address = null,
        #[Nullable, Enum(PaymentMethodEnum::class)]
        public ?PaymentMethodEnum $payment_type = null,
        #[Nullable, StringType]
        public ?string $comment = null,
    ) {}
}
