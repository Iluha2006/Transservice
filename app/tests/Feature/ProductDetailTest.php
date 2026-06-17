<?php

declare(strict_types=1);

use GeekCo\CommerceJson\Bus\QueryBusInterface;
use GeekCo\CommerceJson\Database\Factories\OfferFactory;
use GeekCo\CommerceJson\Database\Factories\OfferPriceFactory;
use GeekCo\CommerceJson\Database\Factories\PriceTypeFactory;
use GeekCo\CommerceJson\Database\Factories\ProductImageFactory;
use GeekCo\CommerceJson\Database\Factories\PropertyDefinitionFactory;
use GeekCo\CommerceJson\Database\Factories\PropertyValueFactory;
use GeekCo\CommerceJson\Database\Factories\StockFactory;
use GeekCo\CommerceJson\Database\Factories\WarehouseFactory;
use GeekCo\CommerceJson\Models\Category;
use GeekCo\CommerceJson\Models\Offer;
use GeekCo\CommerceJson\Models\Product;
use Illuminate\Routing\Middleware\ThrottleRequests;

use function Pest\Laravel\get;
use function Pest\Laravel\withoutMiddleware;

it('loads product detail page with all relationships', function () {
    withoutMiddleware(ThrottleRequests::class);

    $category = Category::factory()->create(['name' => 'Тормозная система']);
    $warehouse = WarehouseFactory::new()->create(['name' => 'Основной склад']);
    $priceType = PriceTypeFactory::new()->create();

    $product = Product::factory()->forCategory($category)->create([
        'name' => 'Тормозные колодки DAF XF',
        'code' => 'BRK-001',
        'manufacturer_brand' => 'AUGER',
        'manufacturer_country' => 'DE',
        'weight' => 2.5,
    ]);

    ProductImageFactory::new()->forProduct($product)->main()->create([
        'url' => 'https://example.com/main.jpg',
    ]);
    ProductImageFactory::new()->forProduct($product)->create([
        'url' => 'https://example.com/alt.jpg',
        'sort' => 1,
    ]);

    $specDef = PropertyDefinitionFactory::new()->stringType()->create(['name' => 'Длина']);
    PropertyValueFactory::new()->forProduct($product)->forProperty($specDef)->stringValue('300mm')->create();

    $oemDef = PropertyDefinitionFactory::new()->stringType()->create([
        'name' => ['ru' => 'OEM номер', 'en' => 'OEM number'],
    ]);
    PropertyValueFactory::new()->forProduct($product)->forProperty($oemDef)->stringValue('OEM-123456')->create();

    $otherDef = PropertyDefinitionFactory::new()->stringType()->create(['name' => 'Цвет']);
    PropertyValueFactory::new()->forProduct($product)->forProperty($otherDef)->stringValue('Черный')->create();

    $offer = OfferFactory::new()->forProduct($product)->create();
    OfferPriceFactory::new()->forOffer($offer)->forPriceType($priceType)->retail(2500.00)->create();
    StockFactory::new()->forOffer($offer)->forWarehouse($warehouse)->inStock(30)->create();

    $analogue = Product::factory()->create([
        'name' => 'Аналог колодок',
        'code' => 'BRK-002',
        'manufacturer_brand' => 'BOSCH',
    ]);
    $product->analogues()->attach($analogue);
    ProductImageFactory::new()->forProduct($analogue)->main()->create([
        'url' => 'https://example.com/analogue.jpg',
    ]);

    $response = get(route('products.show', $product));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('product-detail')
        ->has('product.id')
        ->where('product.name', 'Тормозные колодки DAF XF')
        ->where('product.article', 'BRK-001')
        ->where('product.brand', 'AUGER')
        ->where('product.price', fn ($v) => is_numeric($v) && (float) $v === 2500.0)
        ->where('product.original_price', null)
        ->where('product.discount_percent', null)
        ->where('product.in_stock', true)
        ->where('product.stock_quantity', 30)
        ->where('product.category_name', 'Тормозная система')
        ->where('product.country', 'DE')
        ->where('product.weight', 2.5)
        ->where('product.oem_numbers', 'OEM-123456')
        ->has('product.images', 2)
        ->has('product.specs', 3)
        ->has('product.offers', 1)
        ->has('product.recommendations', 1)
        ->where('product.offers_total', 1)
    );
});

it('returns null price when product has no offers', function () {
    withoutMiddleware(ThrottleRequests::class);

    $product = Product::factory()->create();

    $response = get(route('products.show', $product));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('product-detail')
        ->where('product.price', null)
        ->where('product.in_stock', false)
        ->where('product.stock_quantity', 0)
        ->where('product.offers', [])
        ->where('product.offers_total', 0)
    );
});

it('returns empty images array when product has no images', function () {
    withoutMiddleware(ThrottleRequests::class);

    $product = Product::factory()->create();

    $response = get(route('products.show', $product));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('product-detail')
        ->where('product.images', [])
    );
});

it('returns empty recommendations when product has no analogues', function () {
    withoutMiddleware(ThrottleRequests::class);

    $product = Product::factory()->create();

    $response = get(route('products.show', $product));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('product-detail')
        ->where('product.recommendations', [])
    );
});

it('returns null oem_numbers when no oem property exists', function () {
    withoutMiddleware(ThrottleRequests::class);

    $product = Product::factory()->create();
    $specDef = PropertyDefinitionFactory::new()->stringType()->create(['name' => 'Длина']);
    PropertyValueFactory::new()->forProduct($product)->forProperty($specDef)->stringValue('100mm')->create();

    $response = get(route('products.show', $product));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('product-detail')
        ->where('product.oem_numbers', null)
    );
});

it('returns 404 for non-existent product', function () {
    withoutMiddleware(ThrottleRequests::class);

    get(route('products.show', '00000000-0000-0000-0000-000000000000'))
        ->assertNotFound();
});

it('returns 404 for non-uuid slug', function () {
    withoutMiddleware(ThrottleRequests::class);

    get('/products/not-a-uuid')
        ->assertNotFound();
});

it('returns discount info when offer has discount price', function () {
    withoutMiddleware(ThrottleRequests::class);

    $priceType = PriceTypeFactory::new()->create();
    $product = Product::factory()->create();
    $offer = Offer::factory()->forProduct($product)->create();
    OfferPriceFactory::new()->forOffer($offer)->forPriceType($priceType)->create([
        'price_amount' => 2000.00,
        'price_with_discount_amount' => 1500.00,
        'discount_percent' => 25.00,
    ]);

    $response = get(route('products.show', $product));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('product-detail')
        ->where('product.price', fn ($v) => is_numeric($v) && (float) $v === 1500.0)
        ->where('product.original_price', fn ($v) => is_numeric($v) && (float) $v === 2000.0)
        ->where('product.discount_percent', 25)
    );
});

it('selects minimum price across multiple offers', function () {
    withoutMiddleware(ThrottleRequests::class);

    $priceType = PriceTypeFactory::new()->create();
    $product = Product::factory()->create();

    $offer1 = OfferFactory::new()->forProduct($product)->create();
    OfferPriceFactory::new()->forOffer($offer1)->forPriceType($priceType)->create([
        'price_amount' => 3000.00,
    ]);

    $offer2 = OfferFactory::new()->forProduct($product)->create();
    OfferPriceFactory::new()->forOffer($offer2)->forPriceType($priceType)->create([
        'price_amount' => 2000.00,
    ]);

    $response = get(route('products.show', $product));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('product-detail')
        ->where('product.price', fn ($v) => is_numeric($v) && (float) $v === 2000.0)
        ->has('product.offers', 2)
        ->where('product.offers_total', 2)
    );
});

it('filters out offers without prices', function () {
    withoutMiddleware(ThrottleRequests::class);

    $product = Product::factory()->create();
    $offer = OfferFactory::new()->forProduct($product)->create();

    $response = get(route('products.show', $product));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('product-detail')
        ->where('product.offers', [])
        ->where('product.offers_total', 0)
    );
});

it('sums stock across all offers', function () {
    withoutMiddleware(ThrottleRequests::class);

    $priceType = PriceTypeFactory::new()->create();
    $warehouse = WarehouseFactory::new()->create();
    $product = Product::factory()->create();

    $offer1 = OfferFactory::new()->forProduct($product)->create();
    OfferPriceFactory::new()->forOffer($offer1)->forPriceType($priceType)->create();
    StockFactory::new()->forOffer($offer1)->forWarehouse($warehouse)->inStock(10)->create();

    $offer2 = OfferFactory::new()->forProduct($product)->create();
    OfferPriceFactory::new()->forOffer($offer2)->forPriceType($priceType)->create();
    StockFactory::new()->forOffer($offer2)->forWarehouse($warehouse)->inStock(20)->create();

    $response = get(route('products.show', $product));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('product-detail')
        ->where('product.in_stock', true)
        ->where('product.stock_quantity', 30)
    );
});

it('subtracts reserved quantity from stock total', function () {
    withoutMiddleware(ThrottleRequests::class);

    $priceType = PriceTypeFactory::new()->create();
    $warehouse = WarehouseFactory::new()->create();
    $product = Product::factory()->create();

    $offer = OfferFactory::new()->forProduct($product)->create();
    OfferPriceFactory::new()->forOffer($offer)->forPriceType($priceType)->create();
    StockFactory::new()->forOffer($offer)->forWarehouse($warehouse)->create([
        'quantity' => 10,
        'quantity_reserved' => 7,
    ]);

    $response = get(route('products.show', $product));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('product-detail')
        ->where('product.in_stock', true)
        ->where('product.stock_quantity', 3)
    );
});

it('returns a 500 when query bus fails on product detail', function () {
    $mock = Mockery::mock(QueryBusInterface::class);
    $mock->shouldReceive('ask')
        ->andThrow(new RuntimeException('Database error'));
    $this->app->instance(QueryBusInterface::class, $mock);

    $product = Product::factory()->create();

    get(route('products.show', $product))->assertStatus(500);
});

it('returns zero stock when all quantity is reserved', function () {
    withoutMiddleware(ThrottleRequests::class);

    $priceType = PriceTypeFactory::new()->create();
    $warehouse = WarehouseFactory::new()->create();
    $product = Product::factory()->create();

    $offer = OfferFactory::new()->forProduct($product)->create();
    OfferPriceFactory::new()->forOffer($offer)->forPriceType($priceType)->create();
    StockFactory::new()->forOffer($offer)->forWarehouse($warehouse)->create([
        'quantity' => 5,
        'quantity_reserved' => 10,
    ]);

    $response = get(route('products.show', $product));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('product-detail')
        ->where('product.in_stock', false)
        ->where('product.stock_quantity', 0)
    );
});
