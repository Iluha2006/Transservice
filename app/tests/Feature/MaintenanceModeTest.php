<?php

declare(strict_types=1);

use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;

use function Pest\Laravel\actingAs;
use function Pest\Laravel\get;
use function Pest\Laravel\withoutMiddleware;

beforeEach(function () {
    withoutMiddleware(PreventRequestForgery::class);
    $this->seed(RolesAndPermissionsSeeder::class);
});

it('passes all requests when maintenance is disabled', function () {
    config()->set('app.maintenance_enabled', false);

    get('/')->assertSuccessful();
    get(route('login'))->assertStatus(302);
    get(route('maintenance'))->assertSuccessful();
});

it('blocks unauthenticated requests on home page', function () {
    config()->set('app.maintenance_enabled', true);

    get('/')->assertStatus(503);
});

it('allows login page during maintenance', function () {
    config()->set('app.maintenance_enabled', true);

    get(route('login'))->assertStatus(302);
});

it('allows maintenance preview page during maintenance', function () {
    config()->set('app.maintenance_enabled', true);

    get(route('maintenance'))->assertSuccessful();
});

it('allows health check during maintenance', function () {
    config()->set('app.maintenance_enabled', true);

    get('/up')->assertStatus(200);
});

it('returns json error for blocked pages with json accept header', function () {
    config()->set('app.maintenance_enabled', true);

    get('/', ['Accept' => 'application/json'])
        ->assertStatus(503)
        ->assertJson([
            'error' => [
                'code' => 503,
                'message' => 'Service Unavailable',
            ],
        ]);
});

it('allows commercejson api paths during maintenance', function () {
    config()->set('app.maintenance_enabled', true);

    // Handshake is intentionally public (no auth:sanctum), returns 200
    get('/api/commercejson/handshake')->assertSuccessful();
});

it('allows authenticated users with allowed role during maintenance', function () {
    config()->set('app.maintenance_enabled', true);

    $user = User::factory()
        ->active()
        ->admin()
        ->create();

    actingAs($user);

    get('/')->assertSuccessful();
});

it('blocks authenticated users without allowed role during maintenance', function () {
    config()->set('app.maintenance_enabled', true);

    $user = User::factory()
        ->active()
        ->user()
        ->create();

    actingAs($user);

    get('/')->assertStatus(503);
});

it('allows admin paths during maintenance', function () {
    config()->set('app.maintenance_enabled', true);

    get('/admin/login')->assertSuccessful();
});
