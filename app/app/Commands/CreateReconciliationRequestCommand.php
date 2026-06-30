<?php

declare(strict_types=1);

namespace App\Commands;

use App\Data\ReconciliationRequestData;

final readonly class CreateReconciliationRequestCommand extends BaseCommand
{
    public function __construct(
        public ReconciliationRequestData $data,
    ) {
        parent::__construct(auth()->user());
    }
}
