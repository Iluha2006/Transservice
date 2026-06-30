<?php

declare(strict_types=1);

namespace App\Providers;

use App\Commands\CreateReconciliationRequestCommand;
use App\Handlers\Commands\CreateReconciliationRequestHandler;
use Illuminate\Bus\Dispatcher;
use Illuminate\Support\ServiceProvider;

class ReconciliationServiceProvider extends ServiceProvider
{
    public function register(): void {}

    public function boot(): void
    {
        $this->app->make(Dispatcher::class)->map([
            CreateReconciliationRequestCommand::class => CreateReconciliationRequestHandler::class,
        ]);
    }
}
