<?php

declare(strict_types=1);

namespace App\Commands\TransportCompany;

use App\Commands\BaseCommand;
use App\Models\TransportCompany;

final readonly class ForceDeleteTransportCompanyCommand extends BaseCommand
{
    public function __construct(
        public TransportCompany $model,
    ) {
        parent::__construct(auth()->user());
    }
}
