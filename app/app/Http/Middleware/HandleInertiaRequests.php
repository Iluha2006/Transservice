<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Data\Public\User\UserData;
use App\Queries\Cart\GetCartQuery;
use App\Support\CartCache;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function __construct(
        private readonly QueryBusInterface $queryBus,
    ) {}

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $cartCount = 0;

        if ($request->user()) {
            $userId = $request->user()->id;
            $cached = CartCache::get($userId);

            if ($cached !== null) {
                $cartCount = $cached['count'] ?? 0;
            } else {
                $cart = $this->queryBus->ask(new GetCartQuery(
                    userId: $userId,
                    loadRelations: false,
                ));

                $cartCount = $cart ? $cart->items->sum('quantity') : 0;
            }
        }

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'app_url' => config('app.url'),
            'company' => config('company'),
            'auth' => [
                'user' => $request->user() ? UserData::from($request->user()) : null,
            ],
            'cartCount' => $cartCount,
        ];
    }

    public function redirectTo(Request $request): ?string
    {
        return '/';
    }
}
