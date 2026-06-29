<?php

declare(strict_types=1);

use App\Enums\UserStatusEnum;
use App\Models\Order;
use App\Models\User;
use Database\Factories\PickupPointFactory as AppPickupPointFactory;
use GeekCo\CommerceJson\Database\Factories\CounterpartyFactory;
use GeekCo\CommerceJson\Database\Factories\OfferFactory;
use GeekCo\CommerceJson\Database\Factories\OfferPriceFactory;
use GeekCo\CommerceJson\Database\Factories\PriceTypeFactory;
use GeekCo\CommerceJson\Enums\CurrencyEnum;
use GeekCo\CommerceJson\Enums\OrderStatusEnum;
use GeekCo\CommerceJson\Models\Product;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Support\Facades\Hash;

use function Pest\Laravel\actingAs;
use function Pest\Laravel\assertDatabaseHas;
use function Pest\Laravel\post;
use function Pest\Laravel\withoutMiddleware;

beforeEach(function () {
    withoutMiddleware(PreventRequestForgery::class);

    $this->counterparty = CounterpartyFactory::new()->create();
    $this->user = User::factory()->create([
        'counterparty_id' => $this->counterparty->id,
        'status' => UserStatusEnum::Active,
        'password' => Hash::make('password'),
    ]);

    $this->priceType = PriceTypeFactory::new()->create();
    $this->product = Product::factory()->create(['name' => 'Тормозные колодки', 'is_active' => true]);
    $this->offer = OfferFactory::new()->forProduct($this->product)->create();
    OfferPriceFactory::new()->forOffer($this->offer)->forPriceType($this->priceType)->create([
        'price_amount' => 2500.00,
        'price_currency' => CurrencyEnum::RUB->value,
    ]);

    $this->pickupPoint = AppPickupPointFactory::new()->create();
});

it('redirects to cart when cart is empty', function () {
    actingAs($this->user)
        ->get(route('checkout.index'))
        ->assertRedirect(route('cart.index'));
});

it('shows activation modal when user has no counterparty', function () {
    $userWithoutCounterparty = User::factory()->create(['counterparty_id' => null]);

    actingAs($userWithoutCounterparty)
        ->get(route('checkout.index'))
        ->assertInertia(fn ($page) => $page
            ->component('Checkout/Index')
            ->where('activationRequired', true)
        );
});

it('shows checkout page with cart items', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 2]);

    actingAs($this->user)
        ->get(route('checkout.index'))
        ->assertInertia(fn ($page) => $page
            ->component('Checkout/Index')
            ->has('cart.items', 1)
            ->where('cart.count', 2)
            ->where('cart.total', 5000)
        );
});

it('requires delivery type', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->post(route('checkout.store'), [
            'name' => 'Иван Иванов',
            'phone' => '+7 (999) 123-45-67',
            'email' => 'ivan@example.com',
            'comment' => '',
        ])
        ->assertInvalid('delivery_type');
});

it('requires pickup point when delivery type is pickup', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->post(route('checkout.store'), [
            'name' => 'Иван Иванов',
            'phone' => '+7 (999) 123-45-67',
            'email' => 'ivan@example.com',
            'delivery_type' => 'pickup',
            'pickup_point_id' => null,
            'comment' => '',
        ])
        ->assertInvalid('pickup_point_id');
});

it('requires transport company fields when delivery type is transport', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->post(route('checkout.store'), [
            'name' => 'Иван Иванов',
            'phone' => '+7 (999) 123-45-67',
            'email' => 'ivan@example.com',
            'delivery_type' => 'transport_company',
            'comment' => '',
        ])
        ->assertInvalid(['transport_company_id', 'transport_delivery_method']);
});

it('requires name', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->post(route('checkout.store'), [
            'name' => '',
            'phone' => '+7 (999) 123-45-67',
            'email' => 'ivan@example.com',
            'delivery_type' => 'pickup',
            'pickup_point_id' => $this->pickupPoint->id,
            'comment' => '',
        ])
        ->assertInvalid('name');
});

it('requires phone', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->post(route('checkout.store'), [
            'name' => 'Иван Иванов',
            'phone' => '',
            'email' => 'ivan@example.com',
            'delivery_type' => 'pickup',
            'pickup_point_id' => $this->pickupPoint->id,
            'comment' => '',
        ])
        ->assertInvalid('phone');
});

it('requires email', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->post(route('checkout.store'), [
            'name' => 'Иван Иванов',
            'phone' => '+7 (999) 123-45-67',
            'email' => '',
            'delivery_type' => 'pickup',
            'pickup_point_id' => $this->pickupPoint->id,
            'comment' => '',
        ])
        ->assertInvalid('email');
});

it('creates order via pickup and redirects to success', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 2]);

    actingAs($this->user)
        ->post(route('checkout.store'), [
            'name' => 'Иван Иванов',
            'phone' => '+7 (999) 123-45-67',
            'email' => 'ivan@example.com',
            'delivery_type' => 'pickup',
            'pickup_point_id' => $this->pickupPoint->id,
            'comment' => 'Позвонить перед доставкой',
        ])
        ->assertRedirect();

    assertDatabaseHas('orders', [
        'counterparty_id' => $this->counterparty->id,
        'customer_name' => 'Иван Иванов',
        'customer_phone' => '+7 (999) 123-45-67',
        'customer_email' => 'ivan@example.com',
        'delivery_address_full' => null,
        'pickup_point_id' => $this->pickupPoint->id,
        'comment' => 'Позвонить перед доставкой',
        'delivery_type' => 'pickup',
        'document_type' => 'order',
        'status' => OrderStatusEnum::New->value,
        'totals_subtotal_amount' => 5000,
        'totals_total_amount' => 5000,
    ]);

    assertDatabaseHas('order_items', [
        'product_name' => 'Тормозные колодки',
        'quantity' => 2,
        'price_amount' => 2500,
        'total_amount' => 5000,
    ]);
});

it('prevents accessing another users order success', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->post(route('checkout.store'), [
            'name' => 'Иван',
            'phone' => '+7 (999) 123-45-67',
            'email' => 'ivan@example.com',
            'delivery_type' => 'pickup',
            'pickup_point_id' => $this->pickupPoint->id,
            'comment' => '',
        ]);

    $order = Order::first();

    $otherUser = User::factory()->create([
        'counterparty_id' => CounterpartyFactory::new()->create()->id,
    ]);

    actingAs($otherUser)
        ->get(route('checkout.success', ['order' => $order->id]))
        ->assertForbidden();
});

it('shows order success page for the owner', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->post(route('checkout.store'), [
            'name' => 'Иван Иванов',
            'phone' => '+7 (999) 123-45-67',
            'email' => 'ivan@example.com',
            'delivery_type' => 'pickup',
            'pickup_point_id' => $this->pickupPoint->id,
            'comment' => '',
        ]);

    $order = Order::first();

    actingAs($this->user)
        ->get(route('checkout.success', ['order' => $order->id]))
        ->assertInertia(fn ($page) => $page
            ->component('Checkout/Success')
            ->where('order.number', $order->number)
            ->where('order.customer_name', 'Иван Иванов')
            ->where('order.delivery_address', $this->pickupPoint->address)
            ->has('order.items', 1)
        );
});

it('handles empty cart gracefully during checkout', function () {
    actingAs($this->user);

    actingAs($this->user)
        ->post(route('checkout.store'), [
            'name' => 'Иван Иванов',
            'phone' => '+7 (999) 123-45-67',
            'email' => 'ivan@example.com',
            'delivery_type' => 'pickup',
            'pickup_point_id' => $this->pickupPoint->id,
            'comment' => '',
        ])
        ->assertRedirect()
        ->assertInvalid('cart');
});

it('redirects to checkout page when user has no counterparty during order placement', function () {
    $userWithoutCounterparty = User::factory()->create(['counterparty_id' => null]);

    actingAs($userWithoutCounterparty);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($userWithoutCounterparty)
        ->post(route('checkout.store'), [
            'name' => 'Иван Иванов',
            'phone' => '+7 (999) 123-45-67',
            'email' => 'ivan@example.com',
            'delivery_type' => 'pickup',
            'pickup_point_id' => $this->pickupPoint->id,
            'comment' => '',
        ])
        ->assertInvalid('cart');
});
