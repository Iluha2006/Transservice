<?php

declare(strict_types=1);

namespace App\Handlers\Commands\TransportCompany;

use App\Commands\TransportCompany\CreateTransportCompanyCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Models\TransportCompany;
use App\Repositories\TransportCompanyRepository;
use Exception;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Throwable;

final class CreateTransportCompanyHandler extends BaseCommandHandler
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

        Gate::forUser($user)->authorize('create', TransportCompany::class);
    }

    /**
     * @param  CreateTransportCompanyCommand  $command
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
