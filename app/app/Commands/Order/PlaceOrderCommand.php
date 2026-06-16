<?php

declare(strict_types=1);

namespace App\Commands\Order;

use App\Commands\BaseCommand;
use App\Data\Checkout\CheckoutData;
use App\Models\User;

final readonly class PlaceOrderCommand extends BaseCommand
{
    public function __construct(
        User $user,
        public CheckoutData $checkoutData,
    ) {
        parent::__construct($user);
    }
}
