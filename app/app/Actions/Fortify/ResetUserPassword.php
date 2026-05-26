<?php

namespace App\Actions\Fortify;

use App\Commands\User\ResetPasswordCommand;
use App\Data\Public\User\Forms\ResetPasswordData;
use App\Handlers\Commands\User\ResetPasswordHandler;
use App\Models\User;
use Laravel\Fortify\Contracts\ResetsUserPasswords;
use Throwable;

final readonly class ResetUserPassword implements ResetsUserPasswords
{
    public function __construct(
        private ResetPasswordHandler $handler,
    ) {}

    /**
     * @param  array<string, string>  $input
     *
     * @throws Throwable
     */
    public function reset(User $user, array $input): void
    {
        $data = ResetPasswordData::validateAndCreate($input);
        $this->handler->handle(new ResetPasswordCommand($data, $user));
    }
}
