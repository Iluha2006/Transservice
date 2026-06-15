<?php

declare(strict_types=1);

namespace App\Commands\Cart;

use App\Commands\BaseCommand;

final readonly class RemoveCartItemCommand extends BaseCommand
{
    public function __construct(
        public int $cartItemId,
    ) {
        parent::__construct();
    }
}
