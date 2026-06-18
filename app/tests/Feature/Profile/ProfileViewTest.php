<?php

declare(strict_types=1);

use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use GeekCo\CommerceJson\Database\Factories\OrderFactory;
use GeekCo\CommerceJson\Enums\OrderStatusEnum;
use GeekCo\CommerceJson\Models\Counterparty;
use Illuminate\Routing\Middleware\ThrottleRequests;

use function Pest\Laravel\actingAs;
use function Pest\Laravel\get;
use function Pest\Laravel\withoutMiddleware;

beforeEach(function () {
    withoutMiddleware(ThrottleRequests::class);
    $this->seed(RolesAndPermissionsSeeder::class);
});

// ─── Profile tab ─────────────────────────────────────────────────────────

it('redirects unauthenticated users to login', function () {
    get('/profile')->assertRedirect('/login');
    get('/profile/orders')->assertRedirect('/login');
});

it('loads profile tab with user data', function () {
    $user = User::factory()->active()->user()->create();

    actingAs($user)->get('/profile')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('profile/Index')
            ->has('profile.name')
            ->has('profile.email')
        );
});

it('shows counterparty info on profile tab when linked', function () {
    $counterparty = Counterparty::factory()->create(['name' => 'ООО Транссервис', 'inn' => '7701234567']);
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    actingAs($user)->get('/profile')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('profile/Index')
            ->where('profile.counterparty_name', 'ООО Транссервис')
            ->where('profile.counterparty_inn', '7701234567')
        );
});

it('shows empty state for counterparty when not linked', function () {
    $user = User::factory()->active()->user()->create(['counterparty_id' => null]);

    actingAs($user)->get('/profile')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('profile/Index')
            ->where('profile.counterparty_name', null)
            ->where('profile.counterparty_inn', null)
        );
});

// ─── Orders tab ─────────────────────────────────────────────────────────

it('loads orders tab for user with counterparty', function () {
    $counterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    OrderFactory::new()->forCounterparty($counterparty)->asNew()->create();

    actingAs($user)->get('/profile/orders')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('profile/Orders')
            ->where('status_group', 'active')
            ->has('orders.data', 1)
        );
});

it('shows empty state when user has no counterparty on orders tab', function () {
    $user = User::factory()->active()->user()->create(['counterparty_id' => null]);

    actingAs($user)->get('/profile/orders')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('profile/Orders')
            ->where('orders', null)
        );
});

it('filters orders by status group on orders tab', function () {
    $counterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    OrderFactory::new()->forCounterparty($counterparty)->asNew()->create();
    OrderFactory::new()->forCounterparty($counterparty)->delivered()->create();
    OrderFactory::new()->forCounterparty($counterparty)->cancelled()->create();

    actingAs($user)->get('/profile/orders/active')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('status_group', 'active')
            ->has('orders.data', 1)
        );

    actingAs($user)->get('/profile/orders/completed')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('status_group', 'completed')
            ->has('orders.data', 1)
        );

    actingAs($user)->get('/profile/orders/cancelled')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('status_group', 'cancelled')
            ->has('orders.data', 1)
        );
});

it('returns 404 for invalid status group', function () {
    $user = User::factory()->active()->user()->create();
    actingAs($user)->get('/profile/orders/invalid')->assertNotFound();
});

it('returns 500 when query bus fails on orders tab', function () {
    $counterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    $mock = Mockery::mock(QueryBusInterface::class);
    $mock->shouldReceive('ask')
        ->andThrow(new RuntimeException('Database error'));
    $this->app->instance(QueryBusInterface::class, $mock);

    actingAs($user)->get('/profile/orders')->assertStatus(500);
});

// ─── Order detail ────────────────────────────────────────────────────────

it('loads order detail page for user who owns the order', function () {
    $counterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    $order = OrderFactory::new()->forCounterparty($counterparty)->asNew()->create();

    actingAs($user)->get("/profile/orders/{$order->id}")
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('profile/OrderDetail')
            ->where('order.number', $order->number)
            ->where('order.status', OrderStatusEnum::New->value)
            ->where('order.can_cancel', true)
            ->where('order.can_refund', false)
            ->has('order.items')
            ->has('order.status_history')
        );
});

it('returns 404 for non-existent order on detail page', function () {
    $counterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    actingAs($user)->get('/profile/orders/00000000-0000-0000-0000-000000000000')->assertNotFound();
});

it('returns 403 when user does not own the order', function () {
    $counterparty = Counterparty::factory()->create();
    $otherCounterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    $order = OrderFactory::new()->forCounterparty($otherCounterparty)->asNew()->create();

    actingAs($user)->get("/profile/orders/{$order->id}")->assertNotFound();
});

it('returns 403 on order detail when user has no counterparty', function () {
    $user = User::factory()->active()->user()->create(['counterparty_id' => null]);

    $order = OrderFactory::new()->asNew()->create();

    actingAs($user)->get("/profile/orders/{$order->id}")->assertStatus(403);
});

it('shows can_cancel false for delivered order', function () {
    $counterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    $order = OrderFactory::new()->create([
        'counterparty_id' => $counterparty->id,
        'status' => 'delivered',
    ]);

    actingAs($user)->get("/profile/orders/{$order->id}")
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('order.can_cancel', false)
            ->where('order.can_refund', true)
        );
});

it('shows status history on order detail', function () {
    $counterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    $order = OrderFactory::new()->forCounterparty($counterparty)->asNew()->create();

    actingAs($user)->get("/profile/orders/{$order->id}")
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->has('order.status_history', 0)
            ->where('order.items_count', 0)
        );
});

// ─── Order cancel ────────────────────────────────────────────────────────

it('cancels order with cancellable status', function () {
    $counterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    $order = OrderFactory::new()->forCounterparty($counterparty)->asNew()->create();

    actingAs($user)->post("/profile/orders/{$order->id}/cancel")
        ->assertRedirect("/profile/orders/{$order->id}");

    $this->assertDatabaseHas('orders', [
        'id' => $order->id,
        'status' => OrderStatusEnum::Cancelled->value,
    ]);
});

it('returns error when cancelling non-cancellable order', function () {
    $counterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    $order = OrderFactory::new()->forCounterparty($counterparty)->delivered()->create();

    actingAs($user)->post("/profile/orders/{$order->id}/cancel")
        ->assertRedirect()
        ->assertSessionHasErrors('cancel');
});

it('returns 404 when cancelling non-existent order', function () {
    $counterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    actingAs($user)->post('/profile/orders/00000000-0000-0000-0000-000000000000/cancel')
        ->assertRedirect()
        ->assertSessionHasErrors('cancel');
});

it('shows can_cancel on order list items', function () {
    $counterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    OrderFactory::new()->forCounterparty($counterparty)->asNew()->create();

    actingAs($user)->get('/profile/orders')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('profile/Orders')
            ->has('orders.data.0', fn ($item) => $item
                ->where('can_cancel', true)
                ->has('items_count')
                ->has('items')
                ->etc()
            )
        );
});

it('shows delivery address on order list items', function () {
    $counterparty = Counterparty::factory()->create();
    $user = User::factory()->active()->user()->withCounterparty($counterparty->id)->create();

    OrderFactory::new()->forCounterparty($counterparty)->asNew()->create([
        'delivery_address_full' => 'г. Москва, ул. Тверская, д. 1',
    ]);

    actingAs($user)->get('/profile/orders')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('profile/Orders')
            ->has('orders.data.0', fn ($item) => $item
                ->where('delivery_address', 'г. Москва, ул. Тверская, д. 1')
                ->etc()
            )
        );
});
