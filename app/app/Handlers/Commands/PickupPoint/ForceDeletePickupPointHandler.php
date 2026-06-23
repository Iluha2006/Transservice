<?php

declare(strict_types=1);

namespace App\Handlers\Commands\PickupPoint;

use App\Commands\PickupPoint\ForceDeletePickupPointCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Repositories\PickupPointRepository;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Throwable;

final class ForceDeletePickupPointHandler extends BaseCommandHandler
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

        Gate::forUser($user)->authorize('forceDelete', $command->model);
    }

    /**
     * @param  ForceDeletePickupPointCommand  $command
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
