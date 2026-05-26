<?php

declare(strict_types=1);

namespace App\Commands\User;

use App\Commands\BaseCommand;
use App\Models\User;

final readonly class ForceDeleteUserCommand extends BaseCommand
{
    public function __construct(
        public User $model,
    ) {
        parent::__construct(auth()->user());
    }
}
