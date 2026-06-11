<?php

declare(strict_types=1);

namespace App\Providers;

use App\Models\Cart;
use App\Policies\CartPolicy;
use App\Repositories\CartRepository;
use App\Services\CartService;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class CartServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->scoped(CartRepository::class);
        $this->app->scoped(CartService::class);
    }

    public function boot(): void
    {
        Gate::policy(Cart::class, CartPolicy::class);
    }
}
