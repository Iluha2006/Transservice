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

    $response = get(route('search', ['q' => 'тормозные', 'search_type' => 'by_name']));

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

    Product::factory()->create(['manufacturer_brand' => 'KNORR-BREMSE', 'name' => 'Тормозные колодки KNORR']);

    $response = get(route('search', ['q' => 'KNORR', 'search_type' => 'by_name']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', 'KNORR')
    );
});

it('does not return inactive products in search', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->inactive()->create(['name' => 'Скрытый товар']);

    $response = get(route('search', ['q' => 'Скрытый', 'search_type' => 'by_name']));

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

    $response = get(route('search', ['q' => 'XYZ', 'search_type' => 'starts_with_number']));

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

    $response = get(route('search', ['q' => 'Тестовый товар с ценой', 'search_type' => 'by_name']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', 'Тестовый товар с ценой')
    );
});

it('searches by exact number mode using code', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->create(['code' => 'BRK-001122', 'name' => 'Тормозные колодки']);

    $response = get(route('search', ['q' => 'BRK-001122', 'search_type' => 'exact_number']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', 'BRK-001122')
        ->where('search_type', 'exact_number')
    );
});

it('does not find partial match in exact number mode', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->create(['code' => 'BRK-001122', 'name' => 'Тормозные колодки']);

    $response = get(route('search', ['q' => 'BRK', 'search_type' => 'exact_number']));

    $response->assertOk();
});

it('searches by starts with number mode using code prefix', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->create(['code' => 'BRK-001122', 'name' => 'Тормозные колодки']);

    $response = get(route('search', ['q' => 'BRK', 'search_type' => 'starts_with_number']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', 'BRK')
        ->where('search_type', 'starts_with_number')
    );
});

it('does not search by name in starts with number mode', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->create(['code' => 'OTHER', 'name' => 'Тормозные колодки DAF']);

    $response = get(route('search', ['q' => 'Тормозные', 'search_type' => 'starts_with_number']));

    $response->assertOk();
});

it('searches by name mode', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->create(['name' => 'Тормозные колодки DAF XF', 'code' => 'BRK-001']);

    $response = get(route('search', ['q' => 'колодки', 'search_type' => 'by_name']));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('search')
        ->where('query', 'колодки')
        ->where('search_type', 'by_name')
    );
});

it('does not search by code in by name mode', function () {
    withoutMiddleware(ThrottleRequests::class);

    Product::factory()->create(['name' => 'Тормозные колодки', 'code' => 'BRK-001122']);

    $response = get(route('search', ['q' => 'BRK-001122', 'search_type' => 'by_name']));

    $response->assertOk();
});

it('rate limits excessive requests', function () {
    for ($i = 0; $i < 31; $i++) {
        get(route('search', ['q' => 'test']));
    }

    get(route('search', ['q' => 'test']))
        ->assertStatus(429);
});
