<?php

declare(strict_types=1);

namespace App\Commands\PickupPoint;

use App\Commands\BaseCommand;
use App\Data\PickupPointData;

final readonly class CreatePickupPointCommand extends BaseCommand
{
    public function __construct(
        public PickupPointData $data,
    ) {
        parent::__construct(auth()->user());
    }
}
