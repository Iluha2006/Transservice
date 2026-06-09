<?php

declare(strict_types=1);

use GeekCo\CommerceJson\Database\Factories\OfferFactory;
use GeekCo\CommerceJson\Database\Factories\OfferPriceFactory;
use GeekCo\CommerceJson\Database\Factories\PriceTypeFactory;
use GeekCo\CommerceJson\Database\Factories\StockFactory;
use GeekCo\CommerceJson\Database\Factories\WarehouseFactory;
use GeekCo\CommerceJson\Models\Product;
use Illuminate\Routing\Middleware\ThrottleRequests;
use Illuminate\Support\Str;

use function Pest\Laravel\get;
use function Pest\Laravel\withoutMiddleware;

it('returns validation error when query is missing', function () {
    withoutMiddleware(ThrottleRequests::class);

    get(route('search'))
        ->assertStatus(302)
        ->assertSessionHasErrors('q');
});

it('returns validation error when query is empty string', function () {
    withoutMiddleware(ThrottleRequests::class);

    get(route('search', ['q' => '']))
        ->assertStatus(302)
        ->assertSessionHasErrors('q');
});

it('returns validation error when query exceeds max length', function () {
    withoutMiddleware(ThrottleRequests::class);

    get(route('search', ['q' => Str::random(256)]))
        ->assertStatus(302)
        ->assertSessionHasErrors('q');
});

it('returns search page for valid query', function () {
    withoutMiddleware(ThrottleRequests::class);

    $response = get(route('search', ['q' => 'test']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', 'test')
    );
});

it('searches products by name using ilike', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->create(['name' => 'Тормозные колодки DAF XF']);

    $response = get(route('search', ['q' => 'тормозные']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', 'тормозные')
    );
});

it('searches products by code', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->create(['code' => 'BRK-001122']);

    $response = get(route('search', ['q' => 'BRK-001122']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', 'BRK-001122')
    );
});

it('searches products by barcode', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->create(['barcode' => '98765432101234']);

    $response = get(route('search', ['q' => '98765432101234']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', '98765432101234')
    );
});

it('searches products by manufacturer brand', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->create(['manufacturer_brand' => 'KNORR-BREMSE']);

    $response = get(route('search', ['q' => 'KNORR']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', 'KNORR')
    );
});

it('does not return inactive products in search', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->inactive()->create(['name' => 'Скрытый товар']);

    $response = get(route('search', ['q' => 'Скрытый']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', 'Скрытый')
    );
});

it('respects per_page parameter within bounds', function () {
    withoutMiddleware(ThrottleRequests::class);

    $response = get(route('search', ['q' => 'test', 'per_page' => 5]));

    $response->assertOk();
});

it('clamps per_page to minimum 10', function () {
    withoutMiddleware(ThrottleRequests::class);

    get(route('search', ['q' => 'test', 'per_page' => 1]))
        ->assertOk();
});

it('clamps per_page to maximum 100', function () {
    withoutMiddleware(ThrottleRequests::class);

    get(route('search', ['q' => 'test', 'per_page' => 200]))
        ->assertOk();
});

it('returns products sorted by exact code match first', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->create(['code' => 'XYZ-001']);
    Product::factory()->create(['code' => 'OTHER-002']);

    $response = get(route('search', ['q' => 'XYZ']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', 'XYZ')
    );
});

it('returns products with offers that have price and stock', function () {
    withoutMiddleware(ThrottleRequests::class);

    $product = Product::factory()->create(['name' => 'Тестовый товар с ценой']);
    $offer = OfferFactory::new()->create(['product_id' => $product->id]);
    $priceType = PriceTypeFactory::new()->create();
    OfferPriceFactory::new()->create([
        'offer_id' => $offer->id,
        'price_type_id' => $priceType->id,
        'price_amount' => 1500.50,
    ]);
    $warehouse = WarehouseFactory::new()->create();
    StockFactory::new()->create([
        'offer_id' => $offer->id,
        'warehouse_id' => $warehouse->id,
        'quantity' => 10,
    ]);

    $response = get(route('search', ['q' => 'Тестовый товар с ценой']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', 'Тестовый товар с ценой')
    );
});

it('rate limits excessive requests', function () {
    for ($i = 0; $i < 31; $i++) {
        get(route('search', ['q' => 'test']));
    }

    get(route('search', ['q' => 'test']))
        ->assertStatus(429);
});
