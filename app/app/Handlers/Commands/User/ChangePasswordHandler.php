<?php

declare(strict_types=1);

namespace App\Handlers\Commands\User;

use App\Commands\User\ChangePasswordCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Models\User;
use App\Repositories\UserRepository;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Throwable;

final class ChangePasswordHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly UserRepository $repository,
    ) {}

    /**
     * @param  ChangePasswordCommand  $command
     *
     * @throws Throwable
     */
    protected function execute(CommandInterface $command): Model|User
    {
        return DB::transaction(function () use ($command) {
            return $this->repository->update($command->getUser(), [
                'password' => $command->data->password,
            ]);
        });
    }
}
