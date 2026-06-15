<?php

declare(strict_types=1);

namespace App\Commands\Cart;

use App\Commands\BaseCommand;

final readonly class UpdateCartItemCommand extends BaseCommand
{
    public function __construct(
        public int $cartItemId,
        public int $quantity,
    ) {
        parent::__construct();
    }
}
