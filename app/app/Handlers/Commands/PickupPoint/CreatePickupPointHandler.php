<?php

declare(strict_types=1);

namespace App\Handlers\Commands\PickupPoint;

use App\Commands\PickupPoint\CreatePickupPointCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Models\PickupPoint;
use App\Repositories\PickupPointRepository;
use Exception;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Throwable;

final class CreatePickupPointHandler extends BaseCommandHandler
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

        Gate::forUser($user)->authorize('create', PickupPoint::class);
    }

    /**
     * @param  CreatePickupPointCommand  $command
     *
     * @throws Exception|Throwable
     */
    protected function execute(CommandInterface $command): Model
    {
        return DB::transaction(function () use ($command) {
            return $this->repository->create($command->data->toArray());
        });
    }
}
