<?php

declare(strict_types=1);

namespace App\Commands\User;

use App\Commands\BaseCommand;
use App\Data\Public\User\Forms\ChangePasswordData;
use App\Models\User;

final readonly class ChangePasswordCommand extends BaseCommand
{
    public function __construct(
        public ChangePasswordData $data,
        User $user,
    ) {
        parent::__construct($user);
    }
}
