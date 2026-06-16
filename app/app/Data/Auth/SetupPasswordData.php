<?php

declare(strict_types=1);

namespace App\Data\Auth;

use Spatie\LaravelData\Attributes\Validation\Confirmed;
use Spatie\LaravelData\Attributes\Validation\Email;
use Spatie\LaravelData\Attributes\Validation\Exists;
use Spatie\LaravelData\Attributes\Validation\Min;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Data;

final class SetupPasswordData extends Data
{
    public function __construct(
        #[Required, Email, Exists('users', 'email')]
        public readonly string $email,
        #[Required, StringType, Min(8), Confirmed]
        public readonly string $password,
    ) {}
}
