<?php

declare(strict_types=1);

namespace App\Providers;

use App\Commands\PickupPoint\CreatePickupPointCommand;
use App\Commands\PickupPoint\DeletePickupPointCommand;
use App\Commands\PickupPoint\ForceDeletePickupPointCommand;
use App\Commands\PickupPoint\RestorePickupPointCommand;
use App\Commands\PickupPoint\UpdatePickupPointCommand;
use App\Handlers\Commands\PickupPoint\CreatePickupPointHandler;
use App\Handlers\Commands\PickupPoint\DeletePickupPointHandler;
use App\Handlers\Commands\PickupPoint\ForceDeletePickupPointHandler;
use App\Handlers\Commands\PickupPoint\RestorePickupPointHandler;
use App\Handlers\Commands\PickupPoint\UpdatePickupPointHandler;
use App\Handlers\Queries\PickupPoint\GetPickupPointHandler;
use App\Handlers\Queries\PickupPoint\ListPickupPointsHandler;
use App\Models\PickupPoint;
use App\Policies\PickupPointPolicy;
use App\Queries\PickupPoint\GetPickupPointQuery;
use App\Queries\PickupPoint\ListPickupPointsQuery;
use App\Repositories\PickupPointRepository;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Illuminate\Bus\Dispatcher;
use Illuminate\Contracts\Container\BindingResolutionException;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class PickupPointServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->scoped(PickupPointRepository::class);
    }

    /**
     * @throws BindingResolutionException
     */
    public function boot(): void
    {
        Gate::policy(PickupPoint::class, PickupPointPolicy::class);

        $this->app->make(Dispatcher::class)->map([
            CreatePickupPointCommand::class => CreatePickupPointHandler::class,
            UpdatePickupPointCommand::class => UpdatePickupPointHandler::class,
            DeletePickupPointCommand::class => DeletePickupPointHandler::class,
            ForceDeletePickupPointCommand::class => ForceDeletePickupPointHandler::class,
            RestorePickupPointCommand::class => RestorePickupPointHandler::class,
        ]);

        $this->registerQueryBus();
    }

    private function registerQueryBus(): void
    {
        $bus = $this->app->make(QueryBusInterface::class);

        $bus->register(
            GetPickupPointQuery::class,
            fn ($query) => $this->app->make(GetPickupPointHandler::class)->handle($query),
        );

        $bus->register(
            ListPickupPointsQuery::class,
            fn ($query) => $this->app->make(ListPickupPointsHandler::class)->handle($query),
        );
    }
}
