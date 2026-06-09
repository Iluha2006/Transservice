<?php

declare(strict_types=1);

use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;

use function Pest\Laravel\assertAuthenticated;
use function Pest\Laravel\assertGuest;
use function Pest\Laravel\post;
use function Pest\Laravel\withoutMiddleware;

beforeEach(function () {
    withoutMiddleware(PreventRequestForgery::class);
    $this->seed(RolesAndPermissionsSeeder::class);
});

it('authenticates with valid credentials', function () {
    $user = User::factory()
        ->active()
        ->user()
        ->withPassword('secret123')
        ->create();

    post(route('login.store'), [
        'email' => $user->email,
        'password' => 'secret123',
    ])->assertRedirect('/');

    assertAuthenticated();
});

it('redirects admin user to homepage', function () {
    $user = User::factory()
        ->active()
        ->admin()
        ->withPassword('secret123')
        ->create();

    post(route('login.store'), [
        'email' => $user->email,
        'password' => 'secret123',
    ])->assertRedirect('/');

    assertAuthenticated();
});

it('fails with wrong password', function () {
    $user = User::factory()
        ->active()
        ->user()
        ->withPassword('secret123')
        ->create();

    post(route('login.store'), [
        'email' => $user->email,
        'password' => 'wrong-password',
    ])->assertInvalid('email');

    assertGuest();
});

it('fails with non-existent email', function () {
    post(route('login.store'), [
        'email' => 'nonexistent@example.com',
        'password' => 'secret123',
    ])->assertInvalid('email');

    assertGuest();
});

it('prevents inactive user from authenticating', function () {
    $user = User::factory()
        ->inactive()
        ->user()
        ->withPassword('secret123')
        ->create();

    post(route('login.store'), [
        'email' => $user->email,
        'password' => 'secret123',
    ])->assertInvalid('email');

    assertGuest();
});

it('logs out authenticated user', function () {
    $user = User::factory()
        ->active()
        ->user()
        ->withPassword('secret123')
        ->create();

    post(route('login.store'), [
        'email' => $user->email,
        'password' => 'secret123',
    ]);
    assertAuthenticated();

    post(route('logout'))->assertRedirect('/');
    assertGuest();
});
