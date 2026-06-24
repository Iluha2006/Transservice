<?php

declare(strict_types=1);

namespace App\Providers;

use App\Commands\TransportCompany\CreateTransportCompanyCommand;
use App\Commands\TransportCompany\DeleteTransportCompanyCommand;
use App\Commands\TransportCompany\ForceDeleteTransportCompanyCommand;
use App\Commands\TransportCompany\RestoreTransportCompanyCommand;
use App\Commands\TransportCompany\UpdateTransportCompanyCommand;
use App\Handlers\Commands\TransportCompany\CreateTransportCompanyHandler;
use App\Handlers\Commands\TransportCompany\DeleteTransportCompanyHandler;
use App\Handlers\Commands\TransportCompany\ForceDeleteTransportCompanyHandler;
use App\Handlers\Commands\TransportCompany\RestoreTransportCompanyHandler;
use App\Handlers\Commands\TransportCompany\UpdateTransportCompanyHandler;
use App\Handlers\Queries\TransportCompany\GetTransportCompanyHandler;
use App\Handlers\Queries\TransportCompany\ListTransportCompaniesHandler;
use App\Models\TransportCompany;
use App\Policies\TransportCompanyPolicy;
use App\Queries\TransportCompany\GetTransportCompanyQuery;
use App\Queries\TransportCompany\ListTransportCompaniesQuery;
use App\Repositories\TransportCompanyRepository;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Illuminate\Bus\Dispatcher;
use Illuminate\Contracts\Container\BindingResolutionException;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class TransportCompanyServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->scoped(TransportCompanyRepository::class);
    }

    /**
     * @throws BindingResolutionException
     */
    public function boot(): void
    {
        Gate::policy(TransportCompany::class, TransportCompanyPolicy::class);

        $this->app->make(Dispatcher::class)->map([
            CreateTransportCompanyCommand::class => CreateTransportCompanyHandler::class,
            UpdateTransportCompanyCommand::class => UpdateTransportCompanyHandler::class,
            DeleteTransportCompanyCommand::class => DeleteTransportCompanyHandler::class,
            ForceDeleteTransportCompanyCommand::class => ForceDeleteTransportCompanyHandler::class,
            RestoreTransportCompanyCommand::class => RestoreTransportCompanyHandler::class,
        ]);

        $this->registerQueryBus();
    }

    private function registerQueryBus(): void
    {
        $bus = $this->app->make(QueryBusInterface::class);

        $bus->register(
            GetTransportCompanyQuery::class,
            fn ($query) => $this->app->make(GetTransportCompanyHandler::class)->handle($query),
        );

        $bus->register(
            ListTransportCompaniesQuery::class,
            fn ($query) => $this->app->make(ListTransportCompaniesHandler::class)->handle($query),
        );
    }
}
