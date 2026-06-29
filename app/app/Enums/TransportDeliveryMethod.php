<?php

declare(strict_types=1);

namespace App\Enums;

enum TransportDeliveryMethod: string
{
    case Door = 'door';
    case Terminal = 'terminal';

    public function getLabel(): string
    {
        return match ($this) {
            self::Door => 'До двери',
            self::Terminal => 'До терминала',
        };
    }
}
