<?php

declare(strict_types=1);

namespace App\Data\Base;

use App\Enums\UserStatusEnum;
use DateTimeImmutable;
use Spatie\LaravelData\Attributes\MapName;
use Spatie\LaravelData\Attributes\Validation\Email;
use Spatie\LaravelData\Attributes\Validation\Enum;
use Spatie\LaravelData\Attributes\Validation\IntegerType;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Min;
use Spatie\LaravelData\Attributes\Validation\Nullable;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\Sometimes;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Attributes\Validation\Uuid;
use Spatie\LaravelData\Attributes\WithCast;
use Spatie\LaravelData\Casts\DateTimeInterfaceCast;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Mappers\SnakeCaseMapper;

#[MapName(SnakeCaseMapper::class)]
abstract class BaseUserData extends Data
{
    #[Sometimes, Nullable, IntegerType]
    public ?int $id = null;

    #[Sometimes, Nullable, Uuid]
    public ?string $uuid = null;

    #[Enum(UserStatusEnum::class)]
    public UserStatusEnum $status;

    #[Required, StringType, Max(100)]
    public string $name;

    #[Sometimes, Nullable, StringType, Max(100)]
    public ?string $lastname = null;

    #[Sometimes, Nullable, StringType, Max(100)]
    public ?string $patronymic = null;

    #[Sometimes, Nullable, Email]
    public ?string $email = null;

    #[Sometimes, Nullable, WithCast(DateTimeInterfaceCast::class, format: ['Y-m-d H:i:s', 'Y-m-d\TH:i:sP', 'Y-m-d\TH:i:s'], type: DateTimeImmutable::class)]
    public ?DateTimeImmutable $emailVerifiedAt = null;

    #[Sometimes, Nullable, StringType, Min(12), Max(12)]
    public ?string $phone = null;

    #[Sometimes, Nullable, WithCast(DateTimeInterfaceCast::class, format: ['Y-m-d H:i:s', 'Y-m-d\TH:i:sP', 'Y-m-d\TH:i:s'], type: DateTimeImmutable::class)]
    public ?DateTimeImmutable $phoneVerifiedAt = null;

    #[Sometimes, Nullable, WithCast(DateTimeInterfaceCast::class, format: ['Y-m-d H:i:s', 'Y-m-d\TH:i:sP', 'Y-m-d\TH:i:s'], type: DateTimeImmutable::class)]
    public ?DateTimeImmutable $lastLoginAt = null;

    #[Sometimes, Nullable, WithCast(DateTimeInterfaceCast::class, format: ['Y-m-d H:i:s', 'Y-m-d\TH:i:sP', 'Y-m-d\TH:i:s'], type: DateTimeImmutable::class)]
    public ?DateTimeImmutable $createdAt = null;

    #[Sometimes, Nullable, WithCast(DateTimeInterfaceCast::class, format: ['Y-m-d H:i:s', 'Y-m-d\TH:i:sP', 'Y-m-d\TH:i:s'], type: DateTimeImmutable::class)]
    public ?DateTimeImmutable $updatedAt = null;

    #[Sometimes, Nullable, WithCast(DateTimeInterfaceCast::class, format: ['Y-m-d H:i:s', 'Y-m-d\TH:i:sP', 'Y-m-d\TH:i:s'], type: DateTimeImmutable::class)]
    public ?DateTimeImmutable $deletedAt = null;

    public function getFullName(): string
    {
        return trim("{$this->name} {$this->lastname}");
    }

    public function isEmailVerified(): bool
    {
        return $this->emailVerifiedAt !== null;
    }

    public function isPhoneVerified(): bool
    {
        return $this->phoneVerifiedAt !== null;
    }
}
