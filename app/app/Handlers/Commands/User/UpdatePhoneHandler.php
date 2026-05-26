<?php

declare(strict_types=1);

namespace App\Handlers\Commands\User;

use App\Commands\User\UpdatePhoneCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Models\User;
use App\Repositories\UserRepository;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Throwable;

final class UpdatePhoneHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly UserRepository $repository,
    ) {}

    /**
     * @param  UpdatePhoneCommand  $command
     *
     * @throws Throwable
     */
    protected function execute(CommandInterface $command): Model|User
    {
        return DB::transaction(function () use ($command) {
            return $this->repository->update($command->getUser(), [
                ...$command->data->toArray(),
                'phone_verified_at' => null,
            ]);
        });
    }
}
