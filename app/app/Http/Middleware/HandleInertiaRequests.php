<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Queries\Cart\GetCartQuery;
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
        $cart = $request->user()
            ? $this->queryBus->ask(new GetCartQuery(
                userId: $request->user()->id,
                loadRelations: false,
            ))
            : null;

        $cartCount = $cart ? $cart->items->sum('quantity') : 0;

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'company' => config('company'),
            'auth' => [
                'user' => $request->user(),
            ],
            'cartCount' => $cartCount,
        ];
    }

    public function redirectTo(Request $request): ?string
    {
        return route('filament.admin.auth.login');
    }
}
