<?php

declare(strict_types=1);

namespace App\Handlers\Commands\User;

use App\Commands\User\ForceDeleteUserCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Repositories\UserRepository;
use Exception;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Throwable;

final class ForceDeleteUserHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly UserRepository $repository
    ) {}

    /**
     * @param  ForceDeleteUserCommand  $command
     *
     * @throws Exception
     */
    public function authorize(CommandInterface $command): void
    {
        Gate::forUser($command->getUser())->authorize('force-delete', $command->model);
    }

    /**
     * @param  ForceDeleteUserCommand  $command
     *
     * @throws Throwable
     */
    protected function execute(CommandInterface $command): bool
    {
        return DB::transaction(function () use ($command) {
            return $this->repository->forceDelete($command->model);
        });
    }
}
