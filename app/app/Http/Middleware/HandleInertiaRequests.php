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
        $cartService = app(CartService::class);
        $cart = $request->user()
            ? $cartService->getCart(userId: $request->user()->id, sessionId: null)
            : $cartService->getCart(userId: null, sessionId: $request->session()->getId());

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
