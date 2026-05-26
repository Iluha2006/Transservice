<?php

declare(strict_types=1);

namespace App\Commands\User;

use App\Commands\BaseCommand;
use App\Data\Filament\User\UserFormData;

final readonly class CreateUserCommand extends BaseCommand
{
    public function __construct(
        public UserFormData $data,
    ) {
        parent::__construct(auth()->user());
    }
}
