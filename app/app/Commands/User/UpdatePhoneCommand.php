<?php

declare(strict_types=1);

namespace App\Commands\User;

use App\Commands\BaseCommand;
use App\Data\Public\User\Forms\UserPhoneData;

final readonly class UpdatePhoneCommand extends BaseCommand
{
    public function __construct(
        public UserPhoneData $data
    ) {
        parent::__construct(auth()->user());
    }
}
