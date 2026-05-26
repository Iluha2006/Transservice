<?php

declare(strict_types=1);

namespace App\Commands\User;

use App\Commands\BaseCommand;
use App\Data\Public\User\Forms\ResetPasswordData;
use App\Models\User;

final readonly class ResetPasswordCommand extends BaseCommand
{
    public function __construct(
        public ResetPasswordData $data,
        User $user,
    ) {
        parent::__construct($user);
    }
}
