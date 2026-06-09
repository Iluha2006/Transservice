<?php

declare(strict_types=1);

use App\Jobs\SendCallbackNotification;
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
});

it('creates callback request with valid data', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('callback-request'), [
        'name' => 'Иван',
        'phone' => '+7 (999) 123-45-67',
        'comment' => 'Хочу купить тормозные колодки',
        'agree_to_processing_policy' => true,
    ])->assertRedirect();

    Queue::assertPushed(SendCallbackNotification::class);
});

it('returns validation error when name is missing', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('callback-request'), [
        'phone' => '+7 (999) 123-45-67',
        'agree_to_processing_policy' => true,
    ])->assertInvalid('name');
});

it('returns validation error when name is empty', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('callback-request'), [
        'name' => '',
        'phone' => '+7 (999) 123-45-67',
        'agree_to_processing_policy' => true,
    ])->assertInvalid('name');
});

it('returns validation error when phone is missing', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('callback-request'), [
        'name' => 'Иван',
        'agree_to_processing_policy' => true,
    ])->assertInvalid('phone');
});

it('returns validation error when phone is empty', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('callback-request'), [
        'name' => 'Иван',
        'phone' => '',
        'agree_to_processing_policy' => true,
    ])->assertInvalid('phone');
});

it('returns validation error when policy is not accepted', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('callback-request'), [
        'name' => 'Иван',
        'phone' => '+7 (999) 123-45-67',
        'agree_to_processing_policy' => false,
    ])->assertInvalid('agree_to_processing_policy');
});

it('returns validation error when policy is missing', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('callback-request'), [
        'name' => 'Иван',
        'phone' => '+7 (999) 123-45-67',
    ])->assertInvalid('agree_to_processing_policy');
});

it('accepts callback request without comment', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('callback-request'), [
        'name' => 'Иван',
        'phone' => '+7 (999) 123-45-67',
        'agree_to_processing_policy' => true,
    ])->assertRedirect();

    Queue::assertPushed(SendCallbackNotification::class);
});

it('rate limits excessive callback requests', function () {
    for ($i = 0; $i < 10; $i++) {
        post(route('callback-request'), [
            'name' => 'Иван',
            'phone' => '+7 (999) 123-45-67',
            'agree_to_processing_policy' => true,
        ]);
    }

    post(route('callback-request'), [
        'name' => 'Иван',
        'phone' => '+7 (999) 123-45-67',
        'agree_to_processing_policy' => true,
    ])->assertStatus(429);

    Queue::assertPushed(SendCallbackNotification::class, 10);
});
