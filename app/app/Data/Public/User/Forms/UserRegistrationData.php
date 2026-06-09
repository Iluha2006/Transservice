<?php

declare(strict_types=1);

namespace App\Data\Public\User\Forms;

use Spatie\LaravelData\Attributes\Validation\Accepted;
use Spatie\LaravelData\Attributes\Validation\Email;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Regex;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Attributes\Validation\Unique;
use Spatie\LaravelData\Data;

class UserRegistrationData extends Data
{
    public function __construct(
        #[Required, StringType, Max(100), Regex('/^[А-Яа-яёЁ\s\-]+$/u')]
        public string $name,

        #[StringType, Max(100), Regex('/^[А-Яа-яёЁ\s\-]+$/u')]
        public ?string $lastname,

        #[StringType, Max(100), Regex('/^[А-Яа-яёЁ\s\-]+$/u')]
        public ?string $patronymic,

        #[Required, Email, Max(255), Unique('users', 'email')]
        public string $email,

        #[Required, StringType, Max(20), Unique('users', 'phone')]
        public ?string $phone,

        #[Required, Accepted]
        public bool $agree_to_terms,
    ) {}
}
