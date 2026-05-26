<?php

declare(strict_types=1);

namespace App\Commands\User;

use App\Commands\BaseCommand;
use App\Data\Public\User\Forms\UserProfileData;

final readonly class UpdateProfileCommand extends BaseCommand
{
    public function __construct(
        public UserProfileData $data
    ) {
        parent::__construct(auth()->user());
    }
}
