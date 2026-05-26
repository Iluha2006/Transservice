<?php

declare(strict_types=1);

namespace App\Handlers\Commands\User;

use App\Commands\User\RestoreUserCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Repositories\UserRepository;
use Exception;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Throwable;

final class RestoreUserHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly UserRepository $repository
    ) {}

    /**
     * @param  RestoreUserCommand  $command
     *
     * @throws Exception
     */
    public function authorize(CommandInterface $command): void
    {
        Gate::forUser($command->getUser())->authorize('restore', $command->model);
    }

    /**
     * @param  RestoreUserCommand  $command
     *
     * @throws Throwable
     */
    protected function execute(CommandInterface $command): bool
    {
        return DB::transaction(function () use ($command) {
            return $this->repository->restore($command->model);
        });
    }
}
