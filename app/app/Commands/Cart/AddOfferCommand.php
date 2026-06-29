<?php

declare(strict_types=1);

namespace App\Commands\Cart;

use App\Commands\BaseCommand;

final readonly class AddOfferCommand extends BaseCommand
{
    public function __construct(
        public int $userId,
        public string $offerId,
        public ?string $warehouseId = null,
        public int $quantity = 1,
    ) {
        parent::__construct();
    }
}
