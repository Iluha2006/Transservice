<?php

namespace App\Providers;

use App\Handlers\Queries\Product\GetFilteredProductsHandler;
use App\Handlers\Queries\Product\GetProductAnalogueHandler;
use App\Handlers\Queries\Product\GetProductDetailHandler;
use App\Handlers\Queries\SearchProductsHandler;
use App\Handlers\Queries\User\GetOrderDetailHandler;
use App\Handlers\Queries\User\GetUserOrdersHandler;
use App\Listeners\ProductCacheInvalidator;
use App\Queries\Product\GetFilteredProductsQuery;
use App\Queries\Product\GetProductAnalogueQuery;
use App\Queries\Product\GetProductDetailQuery;
use App\Queries\SearchProductsQuery;
use App\Queries\User\GetOrderDetailQuery;
use App\Queries\User\GetUserOrdersQuery;
use App\Support\Faker\RuPhoneProvider;
use Carbon\CarbonImmutable;
use Faker\Generator;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use GeekCo\CommerceJson\Events\ProductsImported;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Contracts\Events\Dispatcher;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void {}

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureFaker();
        $this->configureDefaults();
        $this->configureQueryBus();
        $this->configureRateLimiting();
        $this->configureEventListeners();
        URL::forceScheme('https');
    }

    protected function configureQueryBus(): void
    {
        $bus = $this->app->make(QueryBusInterface::class);

        $bus->register(
            SearchProductsQuery::class,
            fn ($query) => $this->app->make(SearchProductsHandler::class)->handle($query),
        );

        $bus->register(
            GetProductDetailQuery::class,
            fn ($query) => $this->app->make(GetProductDetailHandler::class)->handle($query),
        );

        $bus->register(
            GetProductAnalogueQuery::class,
            fn ($query) => $this->app->make(GetProductAnalogueHandler::class)->handle($query),
        );

        $bus->register(
            GetFilteredProductsQuery::class,
            fn ($query) => $this->app->make(GetFilteredProductsHandler::class)->handle($query),
        );

        $bus->register(
            GetUserOrdersQuery::class,
            fn ($query) => $this->app->make(GetUserOrdersHandler::class)->handle($query),
        );

        $bus->register(
            GetOrderDetailQuery::class,
            fn ($query) => $this->app->make(GetOrderDetailHandler::class)->handle($query),
        );
    }

    protected function configureFaker(): void
    {
        $this->app->resolving(Generator::class, function (Generator $faker) {
            $faker->addProvider(new RuPhoneProvider($faker));
        });
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureRateLimiting(): void
    {
        RateLimiter::for('login', fn (Request $request): Limit => Limit::perMinute(5)
            ->by($request->input('email').$request->ip())
        );

        RateLimiter::for('register', fn (Request $request): Limit => Limit::perMinute(10)
            ->by($request->input('email').$request->ip())
        );

        RateLimiter::for('search', fn (Request $request): Limit => Limit::perMinute(30)
            ->by($request->user()?->id ?: $request->ip())
        );
    }

    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(8)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }

    protected function configureEventListeners(): void
    {
        $this->app->make(Dispatcher::class)
            ->listen(ProductsImported::class, ProductCacheInvalidator::class);
    }
}
