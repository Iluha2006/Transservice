<?php

declare(strict_types=1);

namespace App\Data\Public\User\Forms;

use Spatie\LaravelData\Attributes\MapName;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Min;
use Spatie\LaravelData\Attributes\Validation\Nullable;
use Spatie\LaravelData\Attributes\Validation\Regex;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\Sometimes;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Mappers\SnakeCaseMapper;

#[MapName(SnakeCaseMapper::class)]
class UserProfileData extends Data
{
    public function __construct(
        #[Required, StringType, Min(1), Max(100), Regex('/^[А-Яа-яёЁ\s\-]+$/u')]
        public string $name,
        #[Sometimes, Nullable, StringType, Min(1), Max(100), Regex('/^[А-Яа-яёЁ\s\-]+$/u')]
        public ?string $lastname,
        #[Sometimes, Nullable, StringType, Min(1), Max(100), Regex('/^[А-Яа-яёЁ\s\-]+$/u')]
        public ?string $patronymic,
    ) {}
}
