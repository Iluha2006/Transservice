<?php

namespace App\Providers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Redirector;
use Illuminate\Support\ServiceProvider;
use Laravel\Fortify\Contracts\LoginResponse;
use Laravel\Fortify\Contracts\LogoutResponse;
use Laravel\Fortify\Fortify;

class FortifyServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->instance(LoginResponse::class, new class implements LoginResponse
        {
            public function toResponse($request): Redirector|RedirectResponse
            {
                return redirect()->intended(
                    $request->user()?->isAdmin()
                        ? route('filament.admin.pages.dashboard')
                        : '/'
                );
            }
        });

        $this->app->instance(LogoutResponse::class, new class implements LogoutResponse
        {
            public function toResponse($request): Redirector|RedirectResponse
            {
                return redirect('/');
            }
        });
    }

    public function boot(): void
    {
        //
    }
}
