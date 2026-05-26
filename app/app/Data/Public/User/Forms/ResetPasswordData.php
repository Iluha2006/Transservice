<?php

declare(strict_types=1);

namespace App\Data\Public\User\Forms;

use Spatie\LaravelData\Attributes\MapName;
use Spatie\LaravelData\Attributes\Validation\Confirmed;
use Spatie\LaravelData\Attributes\Validation\Email;
use Spatie\LaravelData\Attributes\Validation\Exists;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Min;
use Spatie\LaravelData\Attributes\Validation\Password;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Mappers\SnakeCaseMapper;

#[MapName(SnakeCaseMapper::class)]
class ResetPasswordData extends Data
{
    public function __construct(
        #[Required, Email, Exists('users', 'email')]
        public string $email,
        #[Required, StringType, Password(8), Confirmed]
        public string $password,
        #[Required, StringType, Password(8)]
        public string $passwordConfirmation,
        #[Required, StringType, Min(64), Max(128)]
        public string $token
    ) {}
}
