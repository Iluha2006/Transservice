<?php

declare(strict_types=1);

namespace App\Data;

use Spatie\LaravelData\Attributes\Validation\Accepted;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Nullable;
use Spatie\LaravelData\Attributes\Validation\Regex;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Data;

final class CallbackRequestData extends Data
{
    public function __construct(
        #[Required, StringType, Max(255), Regex('/^[А-Яа-яёЁ\s\-]+$/u')]
        public string $name,

        #[Required, StringType, Max(30)]
        public string $phone,

        #[Required, Accepted]
        public bool $agree_to_processing_policy,

        #[Nullable, StringType, Max(1000)]
        public ?string $comment = null,

        #[Nullable, StringType, Max(500)]
        public ?string $page = null,

        #[Nullable, StringType, Max(255)]
        public ?string $location_name = null,
    ) {}
}
