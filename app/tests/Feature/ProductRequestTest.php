<?php

declare(strict_types=1);

use App\Jobs\SendProductRequestNotification;
use App\Models\User;
use GeekCo\CommerceJson\Database\Factories\CounterpartyFactory;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Routing\Middleware\ThrottleRequests;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Queue;

use function Pest\Laravel\actingAs;
use function Pest\Laravel\post;
use function Pest\Laravel\withoutMiddleware;

beforeEach(function () {
    withoutMiddleware(PreventRequestForgery::class);
    Queue::fake();
    Config::set('company.sales_email', 'sales@example.com');
});

it('creates product request with valid data', function () {
    withoutMiddleware(ThrottleRequests::class);

    $user = User::factory()->create();

    actingAs($user)->post(route('product-request'), [
        'product_name' => 'Тормозные колодки',
        'product_article' => 'BR-12345',
        'email' => 'buyer@example.com',
        'phone' => '+7 (999) 123-45-67',
        'quantity' => 5,
    ])->assertRedirect();

    Queue::assertPushed(SendProductRequestNotification::class);
});

it('enriches with counterparty data for authenticated user', function () {
    withoutMiddleware(ThrottleRequests::class);

    $counterparty = CounterpartyFactory::new()->create([
        'name' => 'ООО Тест',
        'inn' => '7701234567',
        'kpp' => '770101001',
        'ogrn' => '1027701234567',
    ]);

    $user = User::factory()->active()->create([
        'email' => 'buyer@example.com',
        'counterparty_id' => $counterparty->id,
    ]);

    actingAs($user)->post(route('product-request'), [
        'product_name' => 'Тормозные колодки',
        'product_article' => 'BR-12345',
        'email' => $user->email,
        'phone' => '+7 (999) 123-45-67',
        'quantity' => 3,
    ])->assertRedirect();

    Queue::assertPushed(SendProductRequestNotification::class, function (SendProductRequestNotification $job) use ($counterparty) {
        return $job->data->counterparty_name === $counterparty->name
            && $job->data->counterparty_inn === $counterparty->inn
            && $job->data->counterparty_kpp === $counterparty->kpp
            && $job->data->counterparty_ogrn === $counterparty->ogrn;
    });
});

it('does not enrich when user has no counterparty', function () {
    withoutMiddleware(ThrottleRequests::class);

    $user = User::factory()->active()->create([
        'email' => 'buyer@example.com',
        'counterparty_id' => null,
    ]);

    actingAs($user)->post(route('product-request'), [
        'product_name' => 'Фильтр масляный',
        'product_article' => 'OF-999',
        'email' => 'buyer@example.com',
        'phone' => '+7 (999) 111-22-33',
        'quantity' => 10,
    ])->assertRedirect();

    Queue::assertPushed(SendProductRequestNotification::class, function (SendProductRequestNotification $job) {
        return $job->data->counterparty_name === null
            && $job->data->counterparty_inn === null;
    });
});

it('validates product name is required', function () {
    withoutMiddleware(ThrottleRequests::class);

    $user = User::factory()->create();

    actingAs($user)->post(route('product-request'), [
        'product_article' => 'BR-12345',
        'email' => 'buyer@example.com',
        'phone' => '+7 (999) 123-45-67',
        'quantity' => 1,
    ])->assertInvalid('product_name');
});

it('validates product article is required', function () {
    withoutMiddleware(ThrottleRequests::class);

    $user = User::factory()->create();

    actingAs($user)->post(route('product-request'), [
        'product_name' => 'Тормозные колодки',
        'email' => 'buyer@example.com',
        'phone' => '+7 (999) 123-45-67',
        'quantity' => 1,
    ])->assertInvalid('product_article');
});

it('validates email is required', function () {
    withoutMiddleware(ThrottleRequests::class);

    $user = User::factory()->create();

    actingAs($user)->post(route('product-request'), [
        'product_name' => 'Тормозные колодки',
        'product_article' => 'BR-12345',
        'phone' => '+7 (999) 123-45-67',
        'quantity' => 1,
    ])->assertInvalid('email');
});

it('validates email format', function () {
    withoutMiddleware(ThrottleRequests::class);

    $user = User::factory()->create();

    actingAs($user)->post(route('product-request'), [
        'product_name' => 'Тормозные колодки',
        'product_article' => 'BR-12345',
        'email' => 'not-an-email',
        'phone' => '+7 (999) 123-45-67',
        'quantity' => 1,
    ])->assertInvalid('email');
});

it('validates phone is required', function () {
    withoutMiddleware(ThrottleRequests::class);

    $user = User::factory()->create();

    actingAs($user)->post(route('product-request'), [
        'product_name' => 'Тормозные колодки',
        'product_article' => 'BR-12345',
        'email' => 'buyer@example.com',
        'quantity' => 1,
    ])->assertInvalid('phone');
});

it('validates quantity is required', function () {
    withoutMiddleware(ThrottleRequests::class);

    $user = User::factory()->create();

    actingAs($user)->post(route('product-request'), [
        'product_name' => 'Тормозные колодки',
        'product_article' => 'BR-12345',
        'email' => 'buyer@example.com',
        'phone' => '+7 (999) 123-45-67',
    ])->assertInvalid('quantity');
});

it('validates quantity minimum', function () {
    withoutMiddleware(ThrottleRequests::class);

    $user = User::factory()->create();

    actingAs($user)->post(route('product-request'), [
        'product_name' => 'Тормозные колодки',
        'product_article' => 'BR-12345',
        'email' => 'buyer@example.com',
        'phone' => '+7 (999) 123-45-67',
        'quantity' => 0,
    ])->assertInvalid('quantity');
});

it('accepts product request with warehouse', function () {
    withoutMiddleware(ThrottleRequests::class);

    $user = User::factory()->create();

    actingAs($user)->post(route('product-request'), [
        'product_name' => 'Масло моторное',
        'product_article' => 'MO-555',
        'email' => 'buyer@example.com',
        'phone' => '+7 (999) 123-45-67',
        'quantity' => 2,
        'warehouse' => 'Основной склад',
    ])->assertRedirect();

    Queue::assertPushed(SendProductRequestNotification::class, function (SendProductRequestNotification $job) {
        return $job->data->warehouse === 'Основной склад';
    });
});

it('rate limits excessive product requests', function () {
    $user = User::factory()->create();

    for ($i = 0; $i < 10; $i++) {
        actingAs($user)->post(route('product-request'), [
            'product_name' => 'Тормозные колодки',
            'product_article' => 'BR-12345',
            'email' => 'buyer@example.com',
            'phone' => '+7 (999) 123-45-67',
            'quantity' => 1,
        ]);
    }

    actingAs($user)->post(route('product-request'), [
        'product_name' => 'Тормозные колодки',
        'product_article' => 'BR-12345',
        'email' => 'buyer@example.com',
        'phone' => '+7 (999) 123-45-67',
        'quantity' => 1,
    ])->assertStatus(429);

    Queue::assertPushed(SendProductRequestNotification::class, 10);
});

it('passes unit_short_name through to job', function () {
    withoutMiddleware(ThrottleRequests::class);

    $user = User::factory()->create();

    actingAs($user)->post(route('product-request'), [
        'product_name' => 'Масло моторное',
        'product_article' => 'MO-555',
        'email' => 'buyer@example.com',
        'phone' => '+7 (999) 123-45-67',
        'quantity' => 2,
        'unit_short_name' => 'л',
    ])->assertRedirect();

    Queue::assertPushed(SendProductRequestNotification::class, function (SendProductRequestNotification $job) {
        return $job->data->unit_short_name === 'л';
    });
});

it('redirects unauthenticated requests to login', function () {
    withoutMiddleware(ThrottleRequests::class);

    post(route('product-request'), [
        'product_name' => 'Тормозные колодки',
        'product_article' => 'BR-12345',
        'email' => 'buyer@example.com',
        'phone' => '+7 (999) 123-45-67',
        'quantity' => 1,
    ])->assertRedirect(route('login'));
});
