<?php

declare(strict_types=1);

namespace App\Commands\Order;

use App\Commands\BaseCommand;
use App\Models\User;

final readonly class CancelOrderCommand extends BaseCommand
{
    public function __construct(
        User $user,
        public string $orderId,
    ) {
        parent::__construct($user);
    }
}
