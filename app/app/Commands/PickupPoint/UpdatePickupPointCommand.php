<?php

declare(strict_types=1);

namespace App\Commands\PickupPoint;

use App\Commands\BaseCommand;
use App\Data\PickupPointData;
use App\Models\PickupPoint;

final readonly class UpdatePickupPointCommand extends BaseCommand
{
    public function __construct(
        public PickupPoint $model,
        public PickupPointData $data,
    ) {
        parent::__construct(auth()->user());
    }
}
