<?php

declare(strict_types=1);

namespace App\Commands\User;

use App\Commands\BaseCommand;
use App\Data\Public\User\Forms\UserRegistrationData;

final readonly class RegisterUserCommand extends BaseCommand
{
    public function __construct(
        public UserRegistrationData $data,
    ) {
        parent::__construct(auth()->user());
    }
}
