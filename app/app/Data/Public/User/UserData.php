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
    public ?DateTimeImmutable $last_login_at = null;

    #[Hidden]
    public ?DateTimeImmutable $created_at = null;

    #[Hidden]
    public ?DateTimeImmutable $updated_at = null;

    #[Hidden]
    public ?DateTimeImmutable $deleted_at = null;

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
            'email_verified_at' => $this->email_verified_at?->format('Y-m-d H:i:s'),
            'phone' => $this->phone,
            'is_phone_verified' => $this->isPhoneVerified(),
            'phone_verified_at' => $this->phone_verified_at?->format('Y-m-d H:i:s'),
            'counterparty_id' => $this->counterparty_id,
        ];
    }
}
