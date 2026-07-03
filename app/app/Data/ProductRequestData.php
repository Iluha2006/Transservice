<?php

declare(strict_types=1);

namespace App\Data;

use Spatie\LaravelData\Attributes\Validation\Email;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Min;
use Spatie\LaravelData\Attributes\Validation\Nullable;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Data;

final class ProductRequestData extends Data
{
    public function __construct(
        #[StringType, Min(1), Max(500)]
        public string $product_name,
        #[StringType, Min(1), Max(255)]
        public string $product_article,
        #[Email, Max(255)]
        public string $email,
        #[StringType, Max(30)]
        public string $phone,
        #[Min(1)]
        public int $quantity,
        #[Nullable, StringType, Max(255)]
        public ?string $warehouse = null,
        public ?string $unit_short_name = null,
        public ?string $counterparty_name = null,
        public ?string $counterparty_inn = null,
        public ?string $counterparty_kpp = null,
        public ?string $counterparty_ogrn = null,
    ) {}
}
