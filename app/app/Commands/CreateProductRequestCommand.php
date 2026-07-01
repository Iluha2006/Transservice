<?php

declare(strict_types=1);

namespace App\Commands;

use App\Data\ProductRequestData;
use App\Models\User;

final readonly class CreateProductRequestCommand extends BaseCommand
{
    public function __construct(
        public ProductRequestData $data,
        ?User $user = null,
    ) {
        parent::__construct($user);
    }
}
