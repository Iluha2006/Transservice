<?php

namespace App\Actions\Fortify;

use App\Commands\User\ChangePasswordCommand;
use App\Data\Public\User\Forms\ChangePasswordData;
use App\Handlers\Commands\User\ChangePasswordHandler;
use App\Models\User;
use Laravel\Fortify\Contracts\UpdatesUserPasswords;
use Throwable;

final readonly class UpdateUserPassword implements UpdatesUserPasswords
{
    public function __construct(
        private ChangePasswordHandler $handler
    ) {}

    /**
     * Validate and update the user's password.
     *
     * @param  array<string, string>  $input
     *
     * @throws Throwable
     */
    public function update(User $user, array $input): void
    {
        $data = ChangePasswordData::validateAndCreate($input);
        $this->handler->handle(new ChangePasswordCommand($data, $user));
    }
}
