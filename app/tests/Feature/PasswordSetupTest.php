<?php

declare(strict_types=1);

use App\Enums\UserStatusEnum;
use App\Models\User;
use GeekCo\CommerceJson\Database\Factories\CounterpartyFactory;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\URL;

use function Pest\Laravel\actingAs;
use function Pest\Laravel\withoutMiddleware;

beforeEach(function () {
    withoutMiddleware(PreventRequestForgery::class);
});

it('shows setup password form with valid signature', function () {
    $user = User::factory()->create(['email' => 'test@example.com']);

    $url = URL::temporarySignedRoute('password.setup', now()->addHours(48), [
        'email' => $user->email,
    ]);

    actingAs($user)
        ->get($url)
        ->assertInertia(fn ($page) => $page
            ->component('Auth/SetupPassword')
            ->where('email', $user->email)
        );
});

it('rejects expired signature', function () {
    $user = User::factory()->create(['email' => 'test@example.com']);

    $url = URL::temporarySignedRoute('password.setup', now()->subHour(), [
        'email' => $user->email,
    ]);

    actingAs($user)
        ->get($url)
        ->assertStatus(410);
});

it('rejects invalid signature', function () {
    $user = User::factory()->create(['email' => 'test@example.com']);

    $url = route('password.setup', ['email' => $user->email, 'signature' => 'invalid']);

    actingAs($user)
        ->get($url)
        ->assertStatus(410);
});

it('sets password for active user with counterparty', function () {
    $counterparty = CounterpartyFactory::new()->create();
    $user = User::factory()->create([
        'email' => 'test@example.com',
        'status' => UserStatusEnum::Active,
        'counterparty_id' => $counterparty->id,
        'password' => null,
    ]);

    actingAs($user)
        ->post(route('password.setup.store'), [
            'email' => $user->email,
            'password' => 'newpassword123',
            'password_confirmation' => 'newpassword123',
        ])
        ->assertRedirect(route('home'));

    $user->refresh();
    expect($user->password)->not->toBeNull();
    expect(Hash::check('newpassword123', $user->password))->toBeTrue();
});

it('rejects inactive user', function () {
    $counterparty = CounterpartyFactory::new()->create();
    $user = User::factory()->create([
        'email' => 'inactive@example.com',
        'status' => UserStatusEnum::Inactive,
        'counterparty_id' => $counterparty->id,
    ]);

    actingAs($user)
        ->post(route('password.setup.store'), [
            'email' => $user->email,
            'password' => 'newpassword123',
            'password_confirmation' => 'newpassword123',
        ])
        ->assertInvalid('email');
});

it('rejects user without counterparty', function () {
    $user = User::factory()->create([
        'email' => 'nocounterparty@example.com',
        'status' => UserStatusEnum::Active,
        'counterparty_id' => null,
    ]);

    actingAs($user)
        ->post(route('password.setup.store'), [
            'email' => $user->email,
            'password' => 'newpassword123',
            'password_confirmation' => 'newpassword123',
        ])
        ->assertInvalid('email');
});

it('requires password confirmation', function () {
    $counterparty = CounterpartyFactory::new()->create();
    $user = User::factory()->create([
        'email' => 'test@example.com',
        'status' => UserStatusEnum::Active,
        'counterparty_id' => $counterparty->id,
    ]);

    actingAs($user)
        ->post(route('password.setup.store'), [
            'email' => $user->email,
            'password' => 'newpassword123',
            'password_confirmation' => 'differentpassword',
        ])
        ->assertInvalid('password');
});
