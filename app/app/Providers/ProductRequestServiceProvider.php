<?php

declare(strict_types=1);

namespace App\Providers;

use App\Commands\CreateProductRequestCommand;
use App\Handlers\Commands\CreateProductRequestHandler;
use Illuminate\Bus\Dispatcher;
use Illuminate\Contracts\Container\BindingResolutionException;
use Illuminate\Support\ServiceProvider;

class ProductRequestServiceProvider extends ServiceProvider
{
    public function register(): void {}

    /**
     * @throws BindingResolutionException
     */
    public function boot(): void
    {
        $this->app->make(Dispatcher::class)->map([
            CreateProductRequestCommand::class => CreateProductRequestHandler::class,
        ]);
    }
}
