<?php

declare(strict_types=1);

namespace App\Data\Public\User\Forms;

use Spatie\LaravelData\Attributes\MapName;
use Spatie\LaravelData\Attributes\Validation\BooleanType;
use Spatie\LaravelData\Attributes\Validation\Email;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Min;
use Spatie\LaravelData\Attributes\Validation\Nullable;
use Spatie\LaravelData\Attributes\Validation\Regex;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\Sometimes;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Attributes\Validation\Unique;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Mappers\SnakeCaseMapper;

#[MapName(SnakeCaseMapper::class)]
class UserRegistrationData extends Data
{
    public function __construct(
        #[Required, StringType, Min(1), Max(100), Regex('/^[А-Яа-яёЁ\s\-]+$/u')]
        public string $name,
        #[Sometimes, Nullable, StringType, Min(1), Max(100), Regex('/^[А-Яа-яёЁ\s\-]+$/u')]
        public ?string $lastname,
        #[Sometimes, Nullable, StringType, Min(1), Max(100), Regex('/^[А-Яа-яёЁ\s\-]+$/u')]
        public ?string $patronymic,
        #[Required, StringType, Unique('users', 'phone'), Min(12), Max(12), Regex('/^\+7\d{10}$/')]
        public string $phone,
        #[Sometimes, Nullable, StringType, Email, Unique('users', 'email')]
        public ?string $email,
        #[Required, BooleanType]
        public bool $agreeToTerms,
    ) {}
}
