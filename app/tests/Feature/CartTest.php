<?php

declare(strict_types=1);

use App\Enums\UserStatusEnum;
use App\Models\CartItem;
use App\Models\User;
use GeekCo\CommerceJson\Database\Factories\CounterpartyFactory;
use GeekCo\CommerceJson\Database\Factories\OfferFactory;
use GeekCo\CommerceJson\Database\Factories\OfferPriceFactory;
use GeekCo\CommerceJson\Database\Factories\PriceTypeFactory;
use GeekCo\CommerceJson\Database\Factories\WarehouseFactory;
use GeekCo\CommerceJson\Enums\CurrencyEnum;
use GeekCo\CommerceJson\Models\Product;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;

use function Pest\Laravel\actingAs;
use function Pest\Laravel\assertDatabaseCount;
use function Pest\Laravel\assertDatabaseHas;
use function Pest\Laravel\delete;
use function Pest\Laravel\patch;
use function Pest\Laravel\post;
use function Pest\Laravel\postJson;
use function Pest\Laravel\withoutMiddleware;

beforeEach(function () {
    withoutMiddleware(PreventRequestForgery::class);

    $this->priceType = PriceTypeFactory::new()->create();
    $this->product = Product::factory()->create(['name' => 'Тормозные колодки', 'is_active' => true]);
    $this->offer = OfferFactory::new()->forProduct($this->product)->create();
    OfferPriceFactory::new()->forOffer($this->offer)->forPriceType($this->priceType)->create([
        'price_amount' => 2500.00,
        'price_currency' => CurrencyEnum::RUB->value,
    ]);

    $this->counterparty = CounterpartyFactory::new()->create();
    $this->user = User::factory()->create([
        'status' => UserStatusEnum::Active,
        'counterparty_id' => $this->counterparty->id,
    ]);
});

it('returns empty cart for authenticated user', function () {
    actingAs($this->user)
        ->get(route('cart.index'))
        ->assertInertia(fn ($page) => $page
            ->component('Cart/ProductCart')
            ->where('cart', null)
        );
});

it('adds item to cart', function () {
    actingAs($this->user)
        ->post(route('cart.add'), [
            'offer_id' => $this->offer->id,
            'quantity' => 1,
        ])->assertRedirect();

    assertDatabaseHas('cart_items', [
        'offer_id' => $this->offer->id,
        'quantity' => 1,
        'price_amount' => 2500.00,
    ]);
});

it('increments quantity when adding same offer twice', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 2]);

    assertDatabaseHas('cart_items', [
        'offer_id' => $this->offer->id,
        'quantity' => 3,
    ]);
});

it('shows cart items', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 2]);

    actingAs($this->user)
        ->get(route('cart.index'))
        ->assertInertia(fn ($page) => $page
            ->component('Cart/ProductCart')
            ->has('cart.items', 1)
            ->where('cart.count', 2)
            ->where('cart.total', 5000)
        );
});

it('updates item quantity', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    $item = CartItem::first();

    actingAs($this->user)
        ->patch(route('cart.update', $item), ['quantity' => 5])
        ->assertRedirect();

    assertDatabaseHas('cart_items', ['id' => $item->id, 'quantity' => 5]);
});

it('removes item from cart', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    $item = CartItem::first();

    actingAs($this->user)
        ->delete(route('cart.remove', $item))
        ->assertRedirect();

    assertDatabaseCount('cart_items', 0);
});

it('prevents modifying another users cart item', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 1]);

    $item = CartItem::first();

    $otherUser = User::factory()->create();
    actingAs($otherUser)
        ->patch(route('cart.update', $item), ['quantity' => 5])
        ->assertForbidden();

    actingAs($otherUser)
        ->delete(route('cart.remove', $item))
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

    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => -5])
        ->assertStatus(422);

    postJson(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 9999999])
        ->assertStatus(422);
});

it('adds item to cart with warehouse_id', function () {
    $warehouse = WarehouseFactory::new()->create();

    actingAs($this->user)
        ->post(route('cart.add'), [
            'offer_id' => $this->offer->id,
            'warehouse_id' => $warehouse->id,
            'quantity' => 3,
        ])->assertRedirect();

    assertDatabaseHas('cart_items', [
        'offer_id' => $this->offer->id,
        'warehouse_id' => $warehouse->id,
        'quantity' => 3,
    ]);
});

it('increments quantity for same offer from different warehouses', function () {
    $warehouseA = WarehouseFactory::new()->create();
    $warehouseB = WarehouseFactory::new()->create();

    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'warehouse_id' => $warehouseA->id, 'quantity' => 2]);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'warehouse_id' => $warehouseB->id, 'quantity' => 3]);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'warehouse_id' => $warehouseA->id, 'quantity' => 1]);

    assertDatabaseCount('cart_items', 2);
    assertDatabaseHas('cart_items', [
        'offer_id' => $this->offer->id,
        'warehouse_id' => $warehouseA->id,
        'quantity' => 3,
    ]);
    assertDatabaseHas('cart_items', [
        'offer_id' => $this->offer->id,
        'warehouse_id' => $warehouseB->id,
        'quantity' => 3,
    ]);
});

it('handles non-existent offer', function () {
    actingAs($this->user);

    post(route('cart.add'), [
        'offer_id' => '00000000-0000-0000-0000-000000000000',
        'quantity' => 1,
    ])->assertNotFound();
});

it('returns 404 for non-existent cart item', function () {
    actingAs($this->user);

    patch(route('cart.update', 99999), ['quantity' => 1])->assertNotFound();
    delete(route('cart.remove', 99999))->assertNotFound();
});

it('clears all items from cart', function () {
    actingAs($this->user);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 3]);
    post(route('cart.add'), ['offer_id' => $this->offer->id, 'quantity' => 2]);
    assertDatabaseCount('cart_items', 1);

    post(route('cart.clear'))
        ->assertRedirect();

    assertDatabaseCount('cart_items', 0);
});

it('does nothing when clearing empty cart', function () {
    actingAs($this->user);

    post(route('cart.clear'))
        ->assertRedirect();

    assertDatabaseCount('cart_items', 0);
});

it('prevents adding to cart for inactive user', function () {
    $inactiveUser = User::factory()->inactive()->create([
        'counterparty_id' => $this->counterparty->id,
    ]);

    actingAs($inactiveUser)
        ->post(route('cart.add'), [
            'offer_id' => $this->offer->id,
            'quantity' => 1,
        ])->assertInvalid('cart');

    assertDatabaseCount('cart_items', 0);
});

it('prevents adding to cart for user without counterparty', function () {
    $userWithoutCounterparty = User::factory()->active()->create([
        'counterparty_id' => null,
    ]);

    actingAs($userWithoutCounterparty)
        ->post(route('cart.add'), [
            'offer_id' => $this->offer->id,
            'quantity' => 1,
        ])->assertInvalid('cart');

    assertDatabaseCount('cart_items', 0);
});

it('prevents adding to cart for user with deactivated counterparty', function () {
    $inactiveCounterparty = CounterpartyFactory::new()->create(['is_active' => false]);
    $userWithInactiveCounterparty = User::factory()->active()->create([
        'counterparty_id' => $inactiveCounterparty->id,
    ]);

    actingAs($userWithInactiveCounterparty)
        ->post(route('cart.add'), [
            'offer_id' => $this->offer->id,
            'quantity' => 1,
        ])->assertInvalid('cart');

    assertDatabaseCount('cart_items', 0);
});
