<?php

declare(strict_types=1);

namespace App\Providers;

use App\Actions\Fortify\CreateNewUser;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Redirector;
use Illuminate\Support\Facades\Hash;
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
                $referer = $request->header('Referer');
                $loginUrl = url('/login');

                if ($referer && $referer !== $loginUrl && ! str_contains($referer, $loginUrl)) {
                    return redirect()->to($referer);
                }

                return redirect()->intended(config('fortify.home'));
            }
        });

        $this->app->instance(LogoutResponse::class, new class implements LogoutResponse
        {
            public function toResponse($request): Redirector|RedirectResponse
            {
                $referer = $request->header('Referer');
                $loginUrl = url('/login');

                if ($referer && $referer !== $loginUrl && ! str_contains($referer, $loginUrl)) {
                    return redirect()->to($referer);
                }

                return redirect(config('fortify.home'));
            }
        });
    }

    public function boot(): void
    {
        Fortify::createUsersUsing(CreateNewUser::class);

        Fortify::authenticateUsing(function (Request $request) {
            $user = User::where('email', $request->email)->first();

            if (! $user || ! $user->isActive()) {
                return null;
            }

            if (Hash::check($request->password, $user->password)) {
                return $user;
            }

            return null;
        });
    }
}
