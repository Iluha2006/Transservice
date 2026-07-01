<?php

declare(strict_types=1);

namespace App\Commands\Cart;

use App\Commands\BaseCommand;
use App\Models\User;

final readonly class AddOfferCommand extends BaseCommand
{
    public function __construct(
        User $user,
        public string $offerId,
        public ?string $warehouseId = null,
        public int $quantity = 1,
    ) {
        parent::__construct($user);
    }
}
