<?php

declare(strict_types=1);

namespace App\Data\Filament\User;

use App\Data\Base\BaseUserData;
use Spatie\LaravelData\Attributes\MapName;
use Spatie\LaravelData\Attributes\Validation\ArrayType;
use Spatie\LaravelData\Attributes\Validation\Nullable;
use Spatie\LaravelData\Attributes\Validation\Sometimes;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Mappers\SnakeCaseMapper;

#[MapName(SnakeCaseMapper::class)]
final class UserFormData extends BaseUserData
{
    #[Sometimes, Nullable, StringType]
    public ?string $password = null;

    /** @var int[]|null */
    #[Sometimes, Nullable, ArrayType]
    public ?array $roles = null;

    /** @var int[]|null */
    #[Sometimes, Nullable, ArrayType]
    public ?array $permissions = null;
}
