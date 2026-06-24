<?php

declare(strict_types=1);

namespace App\Data;

use Spatie\LaravelData\Attributes\Validation\BooleanType;
use Spatie\LaravelData\Attributes\Validation\Email;
use Spatie\LaravelData\Attributes\Validation\IntegerType;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Numeric;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Data;

final class PickupPointData extends Data
{
    public function __construct(
        #[Required, StringType, Max(255)]
        public string $name,

        #[Required, StringType]
        public string $address,

        #[StringType, Max(50)]
        public ?string $phone = null,

        #[StringType, Max(255), Email]
        public ?string $email = null,

        #[StringType, Max(1000)]
        public ?string $opening_hours = null,

        #[StringType, Max(1000)]
        public ?string $description = null,

        #[Required, Numeric]
        public float $latitude = 0,

        #[Required, Numeric]
        public float $longitude = 0,

        #[BooleanType]
        public bool $is_active = true,

        #[IntegerType]
        public int $sort = 0,
    ) {}
}
