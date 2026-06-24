<?php

declare(strict_types=1);

namespace App\Commands\TransportCompany;

use App\Commands\BaseCommand;
use App\Data\TransportCompanyData;
use App\Models\TransportCompany;

final readonly class UpdateTransportCompanyCommand extends BaseCommand
{
    public function __construct(
        public TransportCompany $model,
        public TransportCompanyData $data,
    ) {
        parent::__construct(auth()->user());
    }
}
