<?php

declare(strict_types=1);

namespace App\Enums;

use Filament\Support\Contracts\HasColor;
use Filament\Support\Contracts\HasIcon;
use Filament\Support\Contracts\HasLabel;

enum UserStatusEnum: string implements HasColor, HasIcon, HasLabel
{
    case Active = 'active';
    case Inactive = 'inactive';
    case Blocked = 'blocked';

    public static function list(): array
    {
        return array_map(fn (self $item) => $item->value, self::cases());
    }

    public static function forForm(): array
    {
        return [
            self::Active->value => 'Активирован',
            self::Inactive->value => 'Не активирован',
            self::Blocked->value => 'Заблокирован',
        ];
    }

    public function getLabel(): string
    {
        return self::forForm()[$this->value];
    }

    public function getColor(): string|array|null
    {
        return match ($this) {
            self::Active => 'success',
            self::Inactive => 'gray',
            self::Blocked => 'warning',
        };
    }

    public function getIcon(): ?string
    {
        return match ($this) {
            self::Active => 'heroicon-o-check-circle',
            self::Inactive => 'heroicon-o-minus-circle',
            self::Blocked => 'heroicon-o-pause-circle',
        };
    }
}
