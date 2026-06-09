<?php

declare(strict_types=1);

namespace App\Providers;

use App\Commands\CreateCallbackRequestCommand;
use App\Handlers\Commands\CreateCallbackRequestHandler;
use Illuminate\Bus\Dispatcher;
use Illuminate\Contracts\Container\BindingResolutionException;
use Illuminate\Support\ServiceProvider;

class CallbackServiceProvider extends ServiceProvider
{
    public function register(): void {}

    /**
     * @throws BindingResolutionException
     */
    public function boot(): void
    {
        $this->app->make(Dispatcher::class)->map([
            CreateCallbackRequestCommand::class => CreateCallbackRequestHandler::class,
        ]);
    }
}
