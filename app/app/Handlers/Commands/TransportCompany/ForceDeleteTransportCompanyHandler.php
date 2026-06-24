<?php

declare(strict_types=1);

namespace App\Handlers\Commands\TransportCompany;

use App\Commands\TransportCompany\ForceDeleteTransportCompanyCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Repositories\TransportCompanyRepository;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Throwable;

final class ForceDeleteTransportCompanyHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly TransportCompanyRepository $repository,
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
     * @param  ForceDeleteTransportCompanyCommand  $command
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
