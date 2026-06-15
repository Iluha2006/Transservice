<?php

declare(strict_types=1);

namespace App\Commands\Cart;

use App\Commands\BaseCommand;
use App\Models\Cart;

final readonly class ClearCartCommand extends BaseCommand
{
    public function __construct(
        public Cart $cart,
    ) {
        parent::__construct();
    }
}
