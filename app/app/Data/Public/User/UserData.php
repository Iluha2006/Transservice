<?php

declare(strict_types=1);

namespace App\Data\Public\User;

use App\Data\Base\BaseUserData;
use DateTimeImmutable;
use Spatie\LaravelData\Attributes\Hidden;

class UserData extends BaseUserData
{
    #[Hidden]
    public ?int $id = null;

    #[Hidden]
    public ?DateTimeImmutable $lastLoginAt = null;

    #[Hidden]
    public ?DateTimeImmutable $createdAt = null;

    #[Hidden]
    public ?DateTimeImmutable $updatedAt = null;

    #[Hidden]
    public ?DateTimeImmutable $deletedAt = null;

    public function toArray(): array
    {
        return [
            'id' => $this->uuid,
            'status' => [
                'value' => $this->status->value,
                'label' => $this->status->getLabel(),
            ],
            'name' => $this->name,
            'lastname' => $this->lastname,
            'patronymic' => $this->patronymic,
            'full_name' => $this->getFullName(),
            'email' => $this->email,
            'is_email_verified' => $this->isEmailVerified(),
            'email_verified_at' => $this->emailVerifiedAt?->format('Y-m-d H:i:s'),
            'phone' => $this->phone,
            'is_phone_verified' => $this->isPhoneVerified(),
            'phone_verified_at' => $this->phoneVerifiedAt?->format('Y-m-d H:i:s'),
        ];
    }
}
