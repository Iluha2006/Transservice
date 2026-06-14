<?php

declare(strict_types=1);

use App\Models\CartItem;
use App\Models\User;
use GeekCo\CommerceJson\Database\Factories\OfferFactory;
use GeekCo\CommerceJson\Database\Factories\OfferPriceFactory;
use GeekCo\CommerceJson\Database\Factories\PriceTypeFactory;
use GeekCo\CommerceJson\Enums\CurrencyEnum;
use GeekCo\CommerceJson\Models\Product;

use function Pest\Laravel\actingAs;
use function Pest\Laravel\assertDatabaseCount;
use function Pest\Laravel\assertDatabaseHas;
use function Pest\Laravel\deleteJson;
use function Pest\Laravel\patchJson;
use function Pest\Laravel\postJson;

beforeEach(function () {
    $this->priceType = PriceTypeFactory::new()->create();
    $this->product = Product::factory()->create(['name' => 'Тормозные колодки', 'is_active' => true]);
    $this->offer = OfferFactory::new()->forProduct($this->product)->create();
    OfferPriceFactory::new()->forOffer($this->offer)->forPriceType($this->priceType)->create([
        'price_amount' => 2500.00,
        'price_currency' => CurrencyEnum::RUB->value,
    ]);

    $this->user = User::factory()->create();
});

it('returns empty cart for authenticated user', function () {
    actingAs($this->user)
        ->getJson(route('cart.index'))
        ->assertOk()
        ->assertJson(['items' => [], 'total' => 0, 'count' => 0]);
});

it('requires authentication to add item', function () {
    postJson(route('cart.add'), [
        'offer_id' => $this->offer->id,
        'quantity' => 1,
    ])->assertUnauthorized();
});

it('adds item to cart', function () {
    actingAs($this->user)
        ->postJson(route('cart.add'), [
            'offer_id' => $this->offer->id,
            'quantity' => 1,
        ])
        ->assertOk()
        ->assertJson(['message' => 'Item added to cart', 'count' => 1]);

    assertDatabaseHas('cart_items', [
        'offer_id' => $this->offer->id,
        'quantity' => 1,
        'price_amount' => 2500.00,
    ]);
});

it('increments quantity when adding same offer twice', function () {
    actingAs($this->user);
    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);
    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 2]);

    assertDatabaseHas('cart_items', [
        'offer_id' => $this->offer->id,
        'quantity' => 3,
    ]);
});

it('shows cart items', function () {
    actingAs($this->user);
    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 2]);

    actingAs($this->user)
        ->getJson(route('cart.index'))
        ->assertOk()
        ->assertJsonPath('count', 2)
        ->assertJsonPath('total', 5000)
        ->assertJsonStructure(['items' => [['id', 'offer_id', 'quantity', 'price_amount', 'subtotal']]]);
});

it('updates item quantity', function () {
    actingAs($this->user);
    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    $item = CartItem::first();

    actingAs($this->user)
        ->patchJson(route('cart.update', $item), ['quantity' => 5])
        ->assertOk()
        ->assertJsonPath('subtotal', 12500);

    assertDatabaseHas('cart_items', ['id' => $item->id, 'quantity' => 5]);
});

it('removes item from cart', function () {
    actingAs($this->user);
    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    $item = CartItem::first();

    actingAs($this->user)
        ->deleteJson(route('cart.remove', $item))
        ->assertOk();

    assertDatabaseCount('cart_items', 0);
});

it('prevents modifying another users cart item', function () {
    actingAs($this->user);
    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    $item = CartItem::first();

    $otherUser = User::factory()->create();
    actingAs($otherUser)
        ->patchJson(route('cart.update', $item), ['quantity' => 5])
        ->assertForbidden();

    actingAs($otherUser)
        ->deleteJson(route('cart.remove', $item))
        ->assertForbidden();
});

it('validates offer_id is uuid', function () {
    actingAs($this->user);

    postJson(route('cart.add'), ['offer_id' => 'not-a-uuid'])
        ->assertStatus(422);
});

it('validates quantity range', function () {
    actingAs($this->user);

    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 0])
        ->assertStatus(422);

    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 100])
        ->assertStatus(422);
});

it('handles non-existent offer', function () {
    actingAs($this->user);

    postJson(route('cart.add'), [
        'offer_id' => '00000000-0000-0000-0000-000000000000',
    ])->assertStatus(404);
});

it('returns 404 for non-existent cart item', function () {
    actingAs($this->user);

    patchJson(route('cart.update', 99999), ['quantity' => 1])->assertStatus(404);
    deleteJson(route('cart.remove', 99999))->assertStatus(404);
});
