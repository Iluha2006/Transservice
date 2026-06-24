<?php

declare(strict_types=1);

namespace App\Data;

use Spatie\LaravelData\Attributes\Validation\BooleanType;
use Spatie\LaravelData\Attributes\Validation\IntegerType;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Data;

final class TransportCompanyData extends Data
{
    public function __construct(
        #[Required, StringType, Max(255)]
        public string $name,

        #[StringType]
        public ?string $description = null,

        #[StringType, Max(255)]
        public ?string $website = null,

        #[StringType, Max(50)]
        public ?string $phone = null,

        #[StringType, Max(255)]
        public ?string $logo = null,

        public ?array $delivery_methods = null,

        #[BooleanType]
        public bool $is_active = true,

        #[IntegerType]
        public int $sort = 0,
    ) {}
}
