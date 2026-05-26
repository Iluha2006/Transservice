<?php

declare(strict_types=1);

namespace App\Handlers\Commands\User;

use App\Commands\User\CreateUserCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Models\User;
use App\Repositories\UserRepository;
use Exception;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Throwable;

final class CreateUserHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly UserRepository $repository,
    ) {}

    /**
     * @param  CreateUserCommand  $command
     */
    public function authorize(CommandInterface $command): void
    {
        Gate::forUser($command->getUser())->authorize('create', User::class);
    }

    /**
     * @param  CreateUserCommand  $command
     *
     * @throws Exception|Throwable
     */
    protected function execute(CommandInterface $command): Model|User
    {
        return DB::transaction(function () use ($command) {
            $data = collect($command->data->toArray())
                ->except(['roles', 'permissions', 'full_name'])
                ->toArray();

            $model = $this->repository->create($data);

            if (! $model instanceof User) {
                throw new Exception('Ошибка при создании пользователя');
            }

            if ($command->data->roles !== null) {
                $model->syncRoles($command->data->roles);
            }

            if ($command->data->permissions !== null) {
                $model->syncPermissions($command->data->permissions);
            }

            return $model->load(['roles', 'permissions']);
        });
    }
}
