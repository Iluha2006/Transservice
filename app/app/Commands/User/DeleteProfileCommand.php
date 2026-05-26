<?php

declare(strict_types=1);

namespace App\Commands\User;

use App\Commands\BaseCommand;
use App\Models\User;

final readonly class DeleteProfileCommand extends BaseCommand
{
    public function __construct(
        User $user,
    ) {
        parent::__construct($user);
    }
}
