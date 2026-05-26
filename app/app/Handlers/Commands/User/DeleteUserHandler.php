<?php

declare(strict_types=1);

namespace App\Handlers\Commands\User;

use App\Commands\User\DeleteUserCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Repositories\UserRepository;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Throwable;

final class DeleteUserHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly UserRepository $repository,
    ) {}

    /**
     * @param  DeleteUserCommand  $command
     */
    public function authorize(CommandInterface $command): void
    {
        Gate::forUser($command->getUser())->authorize('delete', $command->model);
    }

    /**
     * @param  DeleteUserCommand  $command
     *
     * @throws Throwable
     */
    protected function execute(CommandInterface $command): bool
    {
        return DB::transaction(function () use ($command) {
            return $this->repository->delete($command->model);
        });
    }
}
