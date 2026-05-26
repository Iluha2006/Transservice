<?php

declare(strict_types=1);

namespace App\Handlers\Commands\User;

use App\Commands\User\UpdateUserCommand;
use App\Enums\UserPermissionEnum;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Models\User;
use App\Repositories\UserRepository;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Throwable;

final class UpdateUserHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly UserRepository $repository,
    ) {}

    /**
     * @param  UpdateUserCommand  $command
     */
    public function authorize(CommandInterface $command): void
    {
        Gate::forUser($command->getUser())->authorize('update', $command->model);
    }

    /**
     * @param  UpdateUserCommand  $command
     *
     * @throws Throwable
     */
    protected function execute(CommandInterface $command): Model|User
    {
        return DB::transaction(function () use ($command) {
            $data = collect($command->data->toArray())
                ->except(['roles', 'permissions', 'full_name'])
                ->toArray();

            if (empty($data['password'])) {
                unset($data['password']);
            }

            /** @var User $model */
            $model = $this->repository->update($command->model, $data);

            if ($command->data->roles !== null) {
                Gate::forUser($command->getUser())->authorize(UserPermissionEnum::UserRoleEdit->value);
                $model->syncRoles($command->data->roles);
            }

            if ($command->data->permissions !== null) {
                Gate::forUser($command->getUser())->authorize(UserPermissionEnum::UserPermissionEdit->value);
                $model->syncPermissions($command->data->permissions);
            }

            return $model->load(['roles', 'permissions']);
        });
    }
}
