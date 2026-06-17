<?php

declare(strict_types=1);

use GeekCo\CommerceJson\Bus\QueryBusInterface;
use GeekCo\CommerceJson\Database\Factories\OfferFactory;
use GeekCo\CommerceJson\Database\Factories\OfferPriceFactory;
use GeekCo\CommerceJson\Database\Factories\PriceTypeFactory;
use GeekCo\CommerceJson\Database\Factories\StockFactory;
use GeekCo\CommerceJson\Database\Factories\WarehouseFactory;
use GeekCo\CommerceJson\Models\Category;
use GeekCo\CommerceJson\Models\Counterparty;
use GeekCo\CommerceJson\Models\Product;
use Illuminate\Routing\Middleware\ThrottleRequests;

use function Pest\Laravel\get;
use function Pest\Laravel\withoutMiddleware;

beforeEach(function () {
    withoutMiddleware(ThrottleRequests::class);
});

// ─── index() ────────────────────────────────────────────────────────────────

it('loads products index page', function () {
    get('/products')
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Products/Index'));
});

it('passes filter options to index page', function () {

    get('/products')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/Index')
            ->has('price_range')
            ->has('available_sorts')
            ->has('categories')
            ->has('partners')
            ->has('warehouses')
        );
});

it('sorts products by name_asc', function () {

    Product::factory()->create(['name' => 'ABB', 'code' => 'C-001']);
    Product::factory()->create(['name' => 'ABC', 'code' => 'C-002']);

    get('/products?sort=name_asc')
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Products/Index'));
});

it('sorts products by name_desc', function () {

    Product::factory()->create(['name' => 'AAA', 'code' => 'C-001']);
    Product::factory()->create(['name' => 'ZZZ', 'code' => 'C-002']);

    get('/products?sort=name_desc')
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Products/Index'));
});

it('sorts products by price_asc', function () {

    $priceType = PriceTypeFactory::new()->create();

    $p1 = Product::factory()->create(['name' => 'Cheap']);
    $o1 = OfferFactory::new()->forProduct($p1)->create();
    OfferPriceFactory::new()->forOffer($o1)->forPriceType($priceType)->create(['price_amount' => 100]);

    $p2 = Product::factory()->create(['name' => 'Expensive']);
    $o2 = OfferFactory::new()->forProduct($p2)->create();
    OfferPriceFactory::new()->forOffer($o2)->forPriceType($priceType)->create(['price_amount' => 500]);

    get('/products?sort=price_asc')
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Products/Index'));
});

it('sorts products by price_desc', function () {

    $priceType = PriceTypeFactory::new()->create();

    $p1 = Product::factory()->create(['name' => 'Cheap']);
    $o1 = OfferFactory::new()->forProduct($p1)->create();
    OfferPriceFactory::new()->forOffer($o1)->forPriceType($priceType)->create(['price_amount' => 100]);

    $p2 = Product::factory()->create(['name' => 'Expensive']);
    $o2 = OfferFactory::new()->forProduct($p2)->create();
    OfferPriceFactory::new()->forOffer($o2)->forPriceType($priceType)->create(['price_amount' => 500]);

    get('/products?sort=price_desc')
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Products/Index'));
});

it('falls back to default sort when sort is invalid', function () {

    get('/products?sort=invalid_sort_value')
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Products/Index'));
});

it('filters products by price range', function () {

    $product = Product::factory()->create(['name' => 'Price filter test']);
    $offer = OfferFactory::new()->forProduct($product)->create();
    $priceType = PriceTypeFactory::new()->create();
    OfferPriceFactory::new()->forOffer($offer)->forPriceType($priceType)->create([
        'price_amount' => 1000.00,
    ]);

    get('/products?price_min=500&price_max=2000')
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Products/Index'));
});

it('filters products by category', function () {

    $category = Category::factory()->create();
    Product::factory()->forCategory($category)->create();

    get('/products?category_id='.$category->id)
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Products/Index'));
});

it('filters products by partner', function () {

    $counterparty = Counterparty::factory()->create();
    Product::factory()->create(['manufacturer_id' => $counterparty->id, 'name' => 'Partner product']);
    Product::factory()->create(['manufacturer_id' => Counterparty::factory()->create()->id, 'name' => 'Other product']);

    get('/products?partner_id='.$counterparty->id)
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Products/Index'));
});

it('filters products by warehouse', function () {

    $priceType = PriceTypeFactory::new()->create();
    $warehouse = WarehouseFactory::new()->create();

    $product = Product::factory()->create(['name' => 'Warehouse product']);
    $offer = OfferFactory::new()->forProduct($product)->create();
    OfferPriceFactory::new()->forOffer($offer)->forPriceType($priceType)->create();
    StockFactory::new()->forOffer($offer)->forWarehouse($warehouse)->create(['quantity' => 5]);

    get('/products?warehouse_id='.$warehouse->id)
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Products/Index'));
});

it('rejects invalid price_min on index', function () {

    get('/products?price_min=abc')
        ->assertRedirect();
});

it('rejects negative price_min value', function () {
    get('/products?price_min=-10')
        ->assertRedirect();
});

it('combines multiple filters on index', function () {
    $category = Category::factory()->create();
    $counterparty = Counterparty::factory()->create();
    $priceType = PriceTypeFactory::new()->create();

    $product = Product::factory()->forCategory($category)->create([
        'manufacturer_id' => $counterparty->id,
        'name' => 'Filtered product',
    ]);
    $offer = OfferFactory::new()->forProduct($product)->create();
    OfferPriceFactory::new()->forOffer($offer)->forPriceType($priceType)->create(['price_amount' => 500]);

    // should not appear in results
    Product::factory()->create(['name' => 'Other product']);

    get('/products?category_id='.$category->id.'&partner_id='.$counterparty->id.'&price_min=100&price_max=1000&sort=name_asc')
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Products/Index'));
});

it('returns a 500 when query bus fails on index', function () {
    $mock = Mockery::mock(QueryBusInterface::class);
    $mock->shouldReceive('ask')
        ->andThrow(new RuntimeException('Database error'));
    $this->app->instance(QueryBusInterface::class, $mock);

    get('/products')->assertStatus(500);
});

// ─── filter() ───────────────────────────────────────────────────────────────

it('loads filter endpoint', function () {

    get('/products/filter?sort=default&per_page=20')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/Index')
            ->has('products')
        );
});

it('returns filter options on filter endpoint by default', function () {

    Product::factory()->create(['manufacturer_brand' => 'TEST-BRAND']);
    $category = Category::factory()->create(['name' => 'Test Category']);
    Product::factory()->forCategory($category)->create();

    get('/products/filter?sort=default')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/Index')
            ->has('products')
            ->has('categories')
            ->has('partners')
            ->has('warehouses')
        );
});

it('supports pagination on filter', function () {

    Product::factory()->count(5)->create();

    get('/products/filter?per_page=2&sort=default')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/Index')
            ->has('products')
        );
});

it('filters by partner on filter endpoint', function () {

    $counterparty = Counterparty::factory()->create();
    Product::factory()->create(['manufacturer_id' => $counterparty->id, 'name' => 'Partner product']);

    get('/products/filter?partner_id='.$counterparty->id.'&sort=default')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/Index')
            ->has('products')
        );
});

it('filters by warehouse on filter endpoint', function () {

    $priceType = PriceTypeFactory::new()->create();
    $warehouse = WarehouseFactory::new()->create();

    $product = Product::factory()->create(['name' => 'Warehouse product']);
    $offer = OfferFactory::new()->forProduct($product)->create();
    OfferPriceFactory::new()->forOffer($offer)->forPriceType($priceType)->create();
    StockFactory::new()->forOffer($offer)->forWarehouse($warehouse)->create(['quantity' => 5]);

    get('/products/filter?warehouse_id='.$warehouse->id.'&sort=default')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/Index')
            ->has('products')
        );
});

it('sorts products by name_desc on filter endpoint', function () {

    Product::factory()->create(['name' => 'AAA', 'code' => 'C-001']);
    Product::factory()->create(['name' => 'ZZZ', 'code' => 'C-002']);

    get('/products/filter?sort=name_desc')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/Index')
            ->has('products')
        );
});

it('sorts products by price_asc on filter endpoint', function () {

    $priceType = PriceTypeFactory::new()->create();

    $p = Product::factory()->create(['name' => 'Test']);
    $o = OfferFactory::new()->forProduct($p)->create();
    OfferPriceFactory::new()->forOffer($o)->forPriceType($priceType)->create(['price_amount' => 200]);

    get('/products/filter?sort=price_asc')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/Index')
            ->has('products')
        );
});

it('falls back to default sort when invalid sort on filter', function () {
    get('/products/filter?sort=bad_sort')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/Index')
            ->has('products')
        );
});

it('filters by category on filter endpoint', function () {
    $category = Category::factory()->create();
    Product::factory()->forCategory($category)->create();

    get('/products/filter?category_id='.$category->id.'&sort=default')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/Index')
            ->has('products')
        );
});

it('filters by price range on filter endpoint', function () {
    $product = Product::factory()->create();
    $offer = OfferFactory::new()->forProduct($product)->create();
    $priceType = PriceTypeFactory::new()->create();
    OfferPriceFactory::new()->forOffer($offer)->forPriceType($priceType)->create(['price_amount' => 1000]);

    get('/products/filter?price_min=500&price_max=2000&sort=default')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/Index')
            ->has('products')
        );
});

it('combines multiple filters on filter endpoint', function () {
    $category = Category::factory()->create();
    $counterparty = Counterparty::factory()->create();

    Product::factory()->forCategory($category)->create([
        'manufacturer_id' => $counterparty->id,
        'name' => 'Multi filtered',
    ]);

    get('/products/filter?category_id='.$category->id.'&partner_id='.$counterparty->id.'&sort=name_desc')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Products/Index')
            ->has('products')
        );
});

it('returns a 500 when query bus fails on filter', function () {
    $mock = Mockery::mock(QueryBusInterface::class);
    $mock->shouldReceive('ask')
        ->andThrow(new RuntimeException('Database error'));
    $this->app->instance(QueryBusInterface::class, $mock);

    get('/products/filter?sort=default')->assertStatus(500);
});
