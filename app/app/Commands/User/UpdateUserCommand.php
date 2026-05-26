<?php

declare(strict_types=1);

namespace App\Commands\User;

use App\Commands\BaseCommand;
use App\Data\Filament\User\UserFormData;
use App\Models\User;

final readonly class UpdateUserCommand extends BaseCommand
{
    public function __construct(
        public User $model,
        public UserFormData $data,
    ) {
        parent::__construct(auth()->user());
    }
}
