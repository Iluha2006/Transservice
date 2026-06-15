<?php

declare(strict_types=1);

namespace App\Providers;

use App\Commands\Cart\AddOfferCommand;
use App\Commands\Cart\ClearCartCommand;
use App\Commands\Cart\RemoveCartItemCommand;
use App\Commands\Cart\UpdateCartItemCommand;
use App\Handlers\Commands\Cart\AddOfferHandler;
use App\Handlers\Commands\Cart\ClearCartHandler;
use App\Handlers\Commands\Cart\RemoveCartItemHandler;
use App\Handlers\Commands\Cart\UpdateCartItemHandler;
use App\Handlers\Queries\Cart\GetCartHandler;
use App\Models\Cart;
use App\Policies\CartPolicy;
use App\Queries\Cart\GetCartQuery;
use App\Repositories\CartRepository;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Illuminate\Support\Facades\Bus;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class CartServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->scoped(CartRepository::class);
    }

    public function boot(): void
    {
        Gate::policy(Cart::class, CartPolicy::class);

        Bus::map([
            AddOfferCommand::class => AddOfferHandler::class,
            UpdateCartItemCommand::class => UpdateCartItemHandler::class,
            RemoveCartItemCommand::class => RemoveCartItemHandler::class,
            ClearCartCommand::class => ClearCartHandler::class,
        ]);

        $this->registerQueryBus();
    }

    private function registerQueryBus(): void
    {
        $bus = $this->app->make(QueryBusInterface::class);

        $bus->register(
            GetCartQuery::class,
            fn ($query) => $this->app->make(GetCartHandler::class)->handle($query),
        );
    }
}
