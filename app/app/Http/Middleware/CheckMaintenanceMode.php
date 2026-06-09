<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Enums\UserRoleEnum;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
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

        // Allow health check, maintenance preview, login, admin panel (Livewire, Filament, Horizon),
        // and CommerceJSON API (auth:sanctum)
        if ($request->is(
            'up',
            'maintenance',
            'login',
            'admin',
            'admin/*',
            'livewire-*',
            'api/commercejson',
            'api/commercejson/*',
            'horizon',
            'horizon/*',
            'filament/exports/*',
            'filament/imports/*',
        )) {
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
                Log::warning('Maintenance mode bypassed by user role', [
                    'user_id' => $user->id,
                    'role' => $user->roles->pluck('name')->implode(', '),
                    'path' => $request->path(),
                    'ip' => $request->ip(),
                ]);

                return $next($request);
            }
        }

        if ($request->expectsJson()) {
            return response()->json([
                'error' => [
                    'code' => 503,
                    'message' => 'Service Unavailable',
                ],
            ], 503)
                ->header('Cache-Control', 'no-cache, no-store, must-revalidate');
        }

        if (app()->bound('debugbar')) {
            app('debugbar')->disable();
        }

        return response()->view('maintenance', [], 503)
            ->header('Cache-Control', 'no-cache, no-store, must-revalidate');
    }
}
