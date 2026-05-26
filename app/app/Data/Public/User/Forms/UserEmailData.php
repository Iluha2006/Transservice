<?php

declare(strict_types=1);

namespace App\Data\Public\User\Forms;

use Spatie\LaravelData\Attributes\MapName;
use Spatie\LaravelData\Attributes\Validation\Email;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\Unique;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Mappers\SnakeCaseMapper;
use Spatie\LaravelData\Support\Validation\References\AuthenticatedUserReference;

#[MapName(SnakeCaseMapper::class)]
class UserEmailData extends Data
{
    public function __construct(
        #[Required, Email, Unique('users', 'email', ignore: new AuthenticatedUserReference)]
        public string $email
    ) {}
}
