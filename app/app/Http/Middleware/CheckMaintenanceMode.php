<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Enums\UserRoleEnum;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class CheckMaintenanceMode
{
    /**
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (! config('app.maintenance_enabled')) {
            return $next($request);
        }

        // Allow health check, maintenance page preview, login, admin panel, and CommerceJSON API (auth:sanctum)
        if ($request->is('up', 'maintenance', 'login', 'admin', 'admin/*', 'api/commercejson*')) {
            return $next($request);
        }

        if (Auth::check()) {
            $user = Auth::user();

            if ($user->hasAnyRole([
                UserRoleEnum::Superuser->value,
                UserRoleEnum::Developer->value,
                UserRoleEnum::Admin->value,
                UserRoleEnum::Moderator->value,
            ])) {
                return $next($request);
            }
        }

        if ($request->expectsJson()) {
            return response()->json([
                'error' => [
                    'code' => 503,
                    'message' => 'Service Unavailable',
                ],
            ], 503);
        }

        if (class_exists('\Debugbar')) {
            \Debugbar::disable();
        }

        return response()->view('maintenance', [], 503);
    }
}
