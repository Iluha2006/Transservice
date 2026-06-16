<?php

declare(strict_types=1);

namespace App\Policies;

use App\Models\Order;
use App\Models\User;

class OrderPolicy
{
    public function view(User $user, Order $order): bool
    {
        return $user->counterparty_id !== null
            && (string) $order->counterparty_id === (string) $user->counterparty_id;
    }

    public function create(User $user): bool
    {
        return true;
    }
}
