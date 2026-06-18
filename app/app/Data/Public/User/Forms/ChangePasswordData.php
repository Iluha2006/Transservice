<?php

declare(strict_types=1);

namespace App\Data\Public\User\Forms;

use Spatie\LaravelData\Attributes\Validation\Confirmed;
use Spatie\LaravelData\Attributes\Validation\CurrentPassword;
use Spatie\LaravelData\Attributes\Validation\Password;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Data;

class ChangePasswordData extends Data
{
    public function __construct(
        #[Required, StringType, Password(8), Confirmed]
        public string $password,
        #[Required, StringType, Password(8), CurrentPassword]
        public string $currentPassword
    ) {}
}
