<?php

declare(strict_types=1);

namespace App\Providers;

use App\Handlers\Commands\Counterparty\UpsertCounterpartyHandler;
use GeekCo\CommerceJson\Commands\UpsertCounterpartyCommand;
use Illuminate\Bus\Dispatcher;
use Illuminate\Contracts\Container\BindingResolutionException;
use Illuminate\Support\ServiceProvider;

class CounterpartyServiceProvider extends ServiceProvider
{
    /**
     * @throws BindingResolutionException
     */
    public function boot(): void
    {
        $this->app->make(Dispatcher::class)->map([
            UpsertCounterpartyCommand::class => UpsertCounterpartyHandler::class,
        ]);
    }
}
