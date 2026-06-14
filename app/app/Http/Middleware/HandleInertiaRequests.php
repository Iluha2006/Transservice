<?php

namespace App\Http\Middleware;

use App\Services\CartService;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $cartCount = 0;

        if ($request->user()) {
            $cartService = app(CartService::class);
            $cart = $cartService->getCart(
                userId: $request->user()->id,
                sessionId: null,
            );

            if ($cart) {
                $cartCount = $cart->items->sum('quantity');
            }
        }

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
