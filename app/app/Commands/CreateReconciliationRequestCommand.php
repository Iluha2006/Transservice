<?php

declare(strict_types=1);

namespace App\Commands;

use App\Data\ReconciliationRequestData;
use App\Models\User;

final readonly class CreateReconciliationRequestCommand extends BaseCommand
{
    public function __construct(
        User $user,
        public ReconciliationRequestData $data,
    ) {
        parent::__construct($user);
    }
}
