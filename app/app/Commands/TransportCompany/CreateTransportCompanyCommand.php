<?php

declare(strict_types=1);

namespace App\Commands\TransportCompany;

use App\Commands\BaseCommand;
use App\Data\TransportCompanyData;

final readonly class CreateTransportCompanyCommand extends BaseCommand
{
    public function __construct(
        public TransportCompanyData $data,
    ) {
        parent::__construct(auth()->user());
    }
}
