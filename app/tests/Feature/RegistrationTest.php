<?php

declare(strict_types=1);

use App\Enums\UserStatusEnum;
use App\Jobs\SendRegistrationNotifications;
use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Routing\Middleware\ThrottleRequests;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Queue;

use function Pest\Laravel\post;
use function Pest\Laravel\withoutMiddleware;

beforeEach(function () {
    withoutMiddleware(PreventRequestForgery::class);
    Queue::fake();
    Mail::fake();
    $this->seed(RolesAndPermissionsSeeder::class);
});

it('registers user with valid data', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('register'), [
        'name' => 'Иван',
        'lastname' => 'Иванов',
        'patronymic' => 'Иванович',
        'email' => 'ivan@example.com',
        'phone' => '+7 (999) 123-45-67',
        'agree_to_terms' => true,
    ])->assertRedirect();

    $user = User::where('email', 'ivan@example.com')->first();
    expect($user)->not->toBeNull()
        ->and($user->status)->toBe(UserStatusEnum::Inactive)
        ->and($user->name)->toBe('Иван')
        ->and($user->lastname)->toBe('Иванов')
        ->and($user->patronymic)->toBe('Иванович')
        ->and($user->password)->toBeNull();

    Queue::assertPushed(SendRegistrationNotifications::class);
});

it('registers user without optional lastname and patronymic', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('register'), [
        'name' => 'Пётр',
        'email' => 'petr@example.com',
        'phone' => '+7 (999) 111-22-33',
        'agree_to_terms' => true,
    ])->assertRedirect();

    $user = User::where('email', 'petr@example.com')->first();
    expect($user)->not->toBeNull()
        ->and($user->lastname)->toBeNull()
        ->and($user->patronymic)->toBeNull()
        ->and($user->phone)->toBe('+7 (999) 111-22-33')
        ->and($user->password)->toBeNull()
        ->and($user->status)->toBe(UserStatusEnum::Inactive);

    Queue::assertPushed(SendRegistrationNotifications::class);
});

it('fails when name is missing', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('register'), [
        'email' => 'ivan@example.com',
        'phone' => '+7 (999) 111-22-33',
        'agree_to_terms' => true,
    ])->assertInvalid('name');

    Queue::assertNothingPushed();
});

it('fails when name contains latin characters', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('register'), [
        'name' => 'Ivan',
        'email' => 'ivan@example.com',
        'phone' => '+7 (999) 111-22-33',
        'agree_to_terms' => true,
    ])->assertInvalid('name');

    Queue::assertNothingPushed();
});

it('fails when lastname contains latin characters', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('register'), [
        'name' => 'Иван',
        'lastname' => 'Ivanov',
        'email' => 'ivan@example.com',
        'phone' => '+7 (999) 111-22-33',
        'agree_to_terms' => true,
    ])->assertInvalid('lastname');

    Queue::assertNothingPushed();
});

it('fails when patronymic contains latin characters', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('register'), [
        'name' => 'Иван',
        'patronymic' => 'Ivanovich',
        'email' => 'ivan@example.com',
        'phone' => '+7 (999) 111-22-33',
        'agree_to_terms' => true,
    ])->assertInvalid('patronymic');

    Queue::assertNothingPushed();
});

it('fails when email is missing', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('register'), [
        'name' => 'Иван',
        'phone' => '+7 (999) 111-22-33',
        'agree_to_terms' => true,
    ])->assertInvalid('email');

    Queue::assertNothingPushed();
});

it('fails when email is already taken', function () {
    withoutMiddleware(ThrottleRequests::class);

    User::factory()->create(['email' => 'existing@example.com']);

    post(route('register'), [
        'name' => 'Иван',
        'email' => 'existing@example.com',
        'phone' => '+7 (999) 111-22-33',
        'agree_to_terms' => true,
    ])->assertInvalid('email');

    Queue::assertNothingPushed();
});

it('fails when phone is already taken', function () {
    withoutMiddleware(ThrottleRequests::class);

    User::factory()->create(['phone' => '+7 (999) 111-22-33']);

    post(route('register'), [
        'name' => 'Иван',
        'email' => 'new@example.com',
        'phone' => '+7 (999) 111-22-33',
        'agree_to_terms' => true,
    ])->assertInvalid('phone');

    Queue::assertNothingPushed();
});

it('fails when phone is missing', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('register'), [
        'name' => 'Иван',
        'email' => 'ivan@example.com',
        'agree_to_terms' => true,
    ])->assertInvalid('phone');

    Queue::assertNothingPushed();
});

it('fails when terms are not accepted', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('register'), [
        'name' => 'Иван',
        'email' => 'ivan@example.com',
        'agree_to_terms' => false,
    ])->assertInvalid('agree_to_terms');

    Queue::assertNothingPushed();
});
