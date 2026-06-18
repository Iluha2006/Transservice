<?php

declare(strict_types=1);

namespace App\Data\Base;

use App\Enums\UserStatusEnum;
use DateTimeImmutable;
use Spatie\LaravelData\Attributes\Validation\Email;
use Spatie\LaravelData\Attributes\Validation\Enum;
use Spatie\LaravelData\Attributes\Validation\Exists;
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
    public ?DateTimeImmutable $email_verified_at = null;

    #[Sometimes, Nullable, StringType, Min(12), Max(12)]
    public ?string $phone = null;

    #[Sometimes, Nullable, WithCast(DateTimeInterfaceCast::class, format: ['Y-m-d H:i:s', 'Y-m-d\TH:i:sP', 'Y-m-d\TH:i:s'], type: DateTimeImmutable::class)]
    public ?DateTimeImmutable $phone_verified_at = null;

    #[Sometimes, Nullable, WithCast(DateTimeInterfaceCast::class, format: ['Y-m-d H:i:s', 'Y-m-d\TH:i:sP', 'Y-m-d\TH:i:s'], type: DateTimeImmutable::class)]
    public ?DateTimeImmutable $last_login_at = null;

    #[Sometimes, Nullable, WithCast(DateTimeInterfaceCast::class, format: ['Y-m-d H:i:s', 'Y-m-d\TH:i:sP', 'Y-m-d\TH:i:s'], type: DateTimeImmutable::class)]
    public ?DateTimeImmutable $created_at = null;

    #[Sometimes, Nullable, WithCast(DateTimeInterfaceCast::class, format: ['Y-m-d H:i:s', 'Y-m-d\TH:i:sP', 'Y-m-d\TH:i:s'], type: DateTimeImmutable::class)]
    public ?DateTimeImmutable $updated_at = null;

    #[Sometimes, Nullable, WithCast(DateTimeInterfaceCast::class, format: ['Y-m-d H:i:s', 'Y-m-d\TH:i:sP', 'Y-m-d\TH:i:s'], type: DateTimeImmutable::class)]
    public ?DateTimeImmutable $deleted_at = null;

    #[Sometimes, Nullable, Uuid, Exists('counterparties', 'id')]
    public ?string $counterparty_id = null;

    public function getFullName(): string
    {
        return trim(implode(' ', array_filter([$this->lastname, $this->name, $this->patronymic])));
    }

    public function isEmailVerified(): bool
    {
        return $this->email_verified_at !== null;
    }

    public function isPhoneVerified(): bool
    {
        return $this->phone_verified_at !== null;
    }
}
