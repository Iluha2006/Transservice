<?php

declare(strict_types=1);

namespace App\Providers;

use App\Commands\Order\CancelOrderCommand;
use App\Commands\Order\PlaceOrderCommand;
use App\Handlers\Commands\Order\CancelOrderHandler;
use App\Handlers\Commands\Order\PlaceOrderHandler;
use App\Models\Order;
use App\Policies\OrderPolicy;
use App\Repositories\OrderRepository;
use Illuminate\Support\Facades\Bus;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class OrderServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(OrderRepository::class);
    }

    public function boot(): void
    {
        Gate::policy(Order::class, OrderPolicy::class);

        Bus::map([
            CancelOrderCommand::class => CancelOrderHandler::class,
            PlaceOrderCommand::class => PlaceOrderHandler::class,
        ]);

        \GeekCo\CommerceJson\Models\Order::saving(function (\GeekCo\CommerceJson\Models\Order $order) {
            Order::handleStatusChange($order);
        });
    }
}
