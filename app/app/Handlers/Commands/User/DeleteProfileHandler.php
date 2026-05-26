<?php

declare(strict_types=1);

namespace App\Handlers\Commands\User;

use App\Commands\User\DeleteProfileCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Repositories\UserRepository;
use Illuminate\Support\Facades\DB;
use Throwable;

final class DeleteProfileHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly UserRepository $repository,
    ) {}

    /**
     * @param  DeleteProfileCommand  $command
     *
     * @throws Throwable
     */
    protected function execute(CommandInterface $command): bool
    {
        return DB::transaction(function () use ($command) {
            return $this->repository->delete($command->getUser());
        });
    }
}
