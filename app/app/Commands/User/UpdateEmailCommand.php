<?php

declare(strict_types=1);

namespace App\Commands\User;

use App\Commands\BaseCommand;
use App\Data\Public\User\Forms\UserEmailData;

final readonly class UpdateEmailCommand extends BaseCommand
{
    public function __construct(
        public UserEmailData $data
    ) {
        parent::__construct(auth()->user());
    }
}
