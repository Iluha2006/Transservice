<?php

declare(strict_types=1);

namespace App\Data\Public\User\Forms;

use Spatie\LaravelData\Attributes\MapName;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Min;
use Spatie\LaravelData\Attributes\Validation\Nullable;
use Spatie\LaravelData\Attributes\Validation\Regex;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Attributes\Validation\Unique;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Mappers\SnakeCaseMapper;
use Spatie\LaravelData\Support\Validation\References\AuthenticatedUserReference;

#[MapName(SnakeCaseMapper::class)]
class UserPhoneData extends Data
{
    public function __construct(
        #[Nullable, StringType, Unique('users', 'phone', ignore: new AuthenticatedUserReference), Min(12), Max(12), Regex('/^\+7\d{10}$/')]
        public ?string $phone
    ) {}
}
