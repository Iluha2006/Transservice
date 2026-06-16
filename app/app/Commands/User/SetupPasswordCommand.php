<?php

declare(strict_types=1);

namespace App\Commands\User;

use App\Commands\BaseCommand;
use App\Data\Auth\SetupPasswordData;
use App\Models\User;

final readonly class SetupPasswordCommand extends BaseCommand
{
    public function __construct(
        public SetupPasswordData $data,
        User $user,
    ) {
        parent::__construct($user);
    }
}
