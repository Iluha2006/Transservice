<?php

declare(strict_types=1);

namespace App\Data\Checkout;

use Spatie\LaravelData\Attributes\Validation\Email;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Data;

final class CheckoutData extends Data
{
    public function __construct(
        #[Required, StringType, Max(255)]
        public readonly string $name,
        #[Required, StringType, Max(20)]
        public readonly string $phone,
        #[Required, Email, Max(255)]
        public readonly string $email,
        #[Required, StringType, Max(1000)]
        public readonly string $delivery_address,
        #[StringType, Max(2000)]
        public readonly ?string $comment = null,
    ) {}
}
