<?php

declare(strict_types=1);

namespace App\Handlers\Commands\User;

use App\Commands\User\RegisterUserCommand;
use App\Enums\UserRoleEnum;
use App\Enums\UserStatusEnum;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Jobs\SendRegistrationNotifications;
use App\Models\User;
use App\Repositories\UserRepository;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Throwable;

final class RegisterUserHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly UserRepository $repository,
    ) {}

    /**
     * @param  RegisterUserCommand  $command
     *
     * @throws Throwable
     */
    protected function execute(CommandInterface $command): Model|User
    {
        return DB::transaction(function () use ($command) {
            $data = $command->data;

            /** @var User $user */
            $user = $this->repository->create([
                'name' => $data->name,
                'lastname' => $data->lastname,
                'patronymic' => $data->patronymic,
                'email' => $data->email,
                'phone' => $data->phone,
                'password' => null,
                'status' => UserStatusEnum::Inactive,
            ]);

            $user->assignRole(UserRoleEnum::User);

            SendRegistrationNotifications::dispatch(
                user: $user,
            );

            return $user;
        });
    }
}
