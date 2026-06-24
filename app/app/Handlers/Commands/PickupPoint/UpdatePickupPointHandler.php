<?php

declare(strict_types=1);

namespace App\Handlers\Commands\PickupPoint;

use App\Commands\PickupPoint\UpdatePickupPointCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Repositories\PickupPointRepository;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Throwable;

final class UpdatePickupPointHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly PickupPointRepository $repository,
    ) {}

    public function authorize(CommandInterface $command): void
    {
        $user = $command->getUser();

        if ($user === null) {
            return;
        }

        Gate::forUser($user)->authorize('update', $command->model);
    }

    /**
     * @param  UpdatePickupPointCommand  $command
     *
     * @throws Throwable
     */
    protected function execute(CommandInterface $command): Model
    {
        return DB::transaction(function () use ($command) {
            return $this->repository->update($command->model, $command->data->toArray());
        });
    }
}
