<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum CurrencyEnum: string implements HasLabel
{
    case RUB = 'RUB';

    public static function list(): array
    {
        return array_map(fn (self $item) => $item->value, self::cases());
    }

    public static function forForm(): array
    {
        return [
            self::RUB->value => '₽',
        ];
    }

    public function getLabel(): string
    {
        return self::forForm()[$this->value];
    }
}
