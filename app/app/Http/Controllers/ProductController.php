<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Data\Product\ProductData;
use App\Http\Requests\ProductFilterRequest;
use App\Queries\Product\GetFilteredProductsQuery;
use App\Queries\Product\GetProductDetailQuery;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\LaravelData\PaginatedDataCollection;

class ProductController extends Controller
{
    public function __construct(
        private readonly QueryBusInterface $queryBus,
    ) {}

    public function index(
        ProductFilterRequest $request,
    ): Response {
        $query = $this->buildQuery($request);

        $products = $this->queryBus->ask($query);

        return Inertia::render('Products/Index', [
            'products' => Inertia::defer(fn () => ProductData::collect($products, PaginatedDataCollection::class)),
        ]);
    }

    public function filter(
        ProductFilterRequest $request,
    ): Response {
        $query = $this->buildQuery($request);

        $products = $this->queryBus->ask($query);

        return Inertia::render('Products/Index', [
            'products' => ProductData::collect($products, PaginatedDataCollection::class),
        ]);
    }

    public function show(string $product): Response
    {
        if (! Str::isUuid($product)) {
            abort(404);
        }

        try {
            $detail = $this->queryBus->ask(new GetProductDetailQuery(id: $product));
        } catch (ModelNotFoundException) {
            abort(404);
        }

        return Inertia::render('product-detail', [
            'product' => $detail,
        ]);
    }

    private function buildQuery(ProductFilterRequest $request): GetFilteredProductsQuery
    {
        $validated = $request->validated();

        return new GetFilteredProductsQuery(
            sort_by: $validated['sort_by'] ?? null,
            sort_dir: $validated['sort_dir'] ?? null,
            price_min: isset($validated['price_min']) ? (float) $validated['price_min'] : null,
            price_max: isset($validated['price_max']) ? (float) $validated['price_max'] : null,
            category_id: $validated['category_id'] ?? null,
            partner_id: $validated['partner_id'] ?? null,
            warehouse_id: $validated['warehouse_id'] ?? null,
            perPage: (int) ($validated['per_page'] ?? 15),
        );
    }
}
