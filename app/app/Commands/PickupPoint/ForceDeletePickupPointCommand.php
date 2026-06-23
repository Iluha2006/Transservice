<?php

declare(strict_types=1);

namespace App\Commands\PickupPoint;

use App\Commands\BaseCommand;
use App\Models\PickupPoint;

final readonly class ForceDeletePickupPointCommand extends BaseCommand
{
    public function __construct(
        public PickupPoint $model,
    ) {
        parent::__construct(auth()->user());
    }
}
