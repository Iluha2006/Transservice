<?php

declare(strict_types=1);

namespace App\Actions\Fortify;

use App\Commands\User\RegisterUserCommand;
use App\Data\Public\User\Forms\UserRegistrationData;
use App\Handlers\Commands\User\RegisterUserHandler;
use App\Models\User;
use Laravel\Fortify\Contracts\CreatesNewUsers;
use Throwable;

final readonly class CreateNewUser implements CreatesNewUsers
{
    public function __construct(
        private RegisterUserHandler $handler
    ) {}

    /**
     * Validate and create a newly registered user.
     *
     * @param  array<string, string>  $input
     *
     * @throws Throwable
     */
    public function create(array $input): User
    {
        $user = UserRegistrationData::validateAndCreate($input);

        return $this->handler->handle(new RegisterUserCommand($user));
    }
}
