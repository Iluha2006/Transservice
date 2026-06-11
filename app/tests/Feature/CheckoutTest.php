<?php

use App\Models\User;
use GeekCo\CommerceJson\Database\Factories\OfferFactory;
use GeekCo\CommerceJson\Database\Factories\OfferPriceFactory;
use GeekCo\CommerceJson\Database\Factories\PriceTypeFactory;
use GeekCo\CommerceJson\Enums\CurrencyEnum;
use GeekCo\CommerceJson\Models\Product;

use function Pest\Laravel\actingAs;
use function Pest\Laravel\assertDatabaseCount;
use function Pest\Laravel\assertDatabaseHas;
use function Pest\Laravel\postJson;

beforeEach(function () {
    $this->priceType = PriceTypeFactory::new()->create();
    $this->product = Product::factory()->create(['name' => 'Тестовый товар', 'is_active' => true]);
    $this->offer = OfferFactory::new()->forProduct($this->product)->create();
    OfferPriceFactory::new()->forOffer($this->offer)->forPriceType($this->priceType)->create([
        'price_amount' => 1500.00,
        'price_currency' => CurrencyEnum::RUB->value,
    ]);

    $this->user = User::factory()->create([
        'name' => 'Иван',
        'lastname' => 'Иванов',
        'patronymic' => 'Иванович',
        'phone' => '+7 999 123-45-67',
    ]);
});

it('requires authentication', function () {
    postJson(route('checkout'))
        ->assertUnauthorized();
});

it('creates order from cart', function () {
    actingAs($this->user);
    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 2]);

    actingAs($this->user)
        ->postJson(route('checkout'))
        ->assertStatus(201)
        ->assertJsonStructure(['message', 'order' => ['id', 'number', 'status', 'total_amount', 'total_currency']])
        ->assertJsonPath('order.status', 'new')
        ->assertJsonPath('order.total_amount', 3000);

    assertDatabaseHas('orders', [
        'customer_name' => 'Иванов Иван Иванович',
        'customer_phone' => '+7 999 123-45-67',
        'totals_subtotal_amount' => 3000.00,
        'totals_total_amount' => 3000.00,
    ]);

    assertDatabaseHas('order_items', [
        'product_id' => $this->product->id,
        'product_name' => 'Тестовый товар',
        'quantity' => 2,
        'price_amount' => 1500.00,
        'total_amount' => 3000.00,
    ]);

    assertDatabaseCount('cart_items', 0);
});

it('returns 422 when cart is empty', function () {
    actingAs($this->user)
        ->postJson(route('checkout'))
        ->assertStatus(422)
        ->assertJsonPath('error.code', 'CART_EMPTY');
});

it('accepts delivery and payment info', function () {
    actingAs($this->user);
    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->postJson(route('checkout'), [
            'delivery_type' => 'courier',
            'delivery_address' => 'г. Москва, ул. Ленина, д. 1',
            'payment_type' => 'invoice',
            'comment' => 'Пожалуйста, доставьте до обеда',
        ])
        ->assertStatus(201);

    assertDatabaseHas('orders', [
        'delivery_type' => 'courier',
        'delivery_address_full' => 'г. Москва, ул. Ленина, д. 1',
        'payment_type' => 'invoice',
        'comment' => 'Пожалуйста, доставьте до обеда',
    ]);
});

it('handles multiple items', function () {
    $product2 = Product::factory()->create(['name' => 'Масло моторное', 'is_active' => true]);
    $offer2 = OfferFactory::new()->forProduct($product2)->create();
    OfferPriceFactory::new()->forOffer($offer2)->forPriceType($this->priceType)->create([
        'price_amount' => 3500.00,
        'price_currency' => CurrencyEnum::RUB->value,
    ]);

    actingAs($this->user);
    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);
    postJson(route('cart.add'), ['offer_id' => $offer2->id, 'quantity' => 3]);

    actingAs($this->user)
        ->postJson(route('checkout'))
        ->assertStatus(201)
        ->assertJsonPath('order.total_amount', 1500 + 3500 * 3);

    assertDatabaseCount('order_items', 2);
});

it('validates delivery_type enum', function () {
    actingAs($this->user);
    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->postJson(route('checkout'), [
            'delivery_type' => 'invalid_delivery',
        ])->assertStatus(422);
});

it('validates payment_type enum', function () {
    actingAs($this->user);
    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->postJson(route('checkout'), [
            'payment_type' => 'invalid_payment',
        ])->assertStatus(422);
});

it('is idempotent with same X-Idempotency-Key', function () {
    actingAs($this->user);
    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    $key = 'checkout-key-'.bin2hex(random_bytes(4));

    $response1 = actingAs($this->user)
        ->withHeaders(['X-Idempotency-Key' => $key])
        ->postJson(route('checkout'))
        ->assertStatus(201);

    assertDatabaseCount('orders', 1);

    $response2 = actingAs($this->user)
        ->withHeaders(['X-Idempotency-Key' => $key])
        ->postJson(route('checkout'));

    $response2->assertStatus(201);
    expect($response2->json())->toEqual($response1->json());

    assertDatabaseCount('orders', 1);
    assertDatabaseCount('cart_items', 0);
});

it('processes different X-Idempotency-Keys as separate orders', function () {
    actingAs($this->user);

    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->withHeaders(['X-Idempotency-Key' => 'key-a'])
        ->postJson(route('checkout'))
        ->assertStatus(201);

    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    actingAs($this->user)
        ->withHeaders(['X-Idempotency-Key' => 'key-b'])
        ->postJson(route('checkout'))
        ->assertStatus(201);

    assertDatabaseCount('orders', 2);
});
