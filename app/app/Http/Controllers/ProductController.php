<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Data\Product\GetFilteredProductsQueryData;
use App\Handlers\Queries\Product\GetFilteredProductsHandler;
use App\Handlers\Queries\Product\GetFilterOptionsHandler;
use App\Http\Resources\ProductResource;
use App\Queries\Product\GetProductDetailQuery;
use App\Repositories\CategoryRepository;
use App\Repositories\CounterpartyRepository;
use App\Repositories\ProductRepository;
use App\Repositories\WarehouseRepository;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function __construct(
        private readonly QueryBusInterface $queryBus,
        private readonly GetFilteredProductsHandler $filteredProductsHandler,
        private readonly GetFilterOptionsHandler $filterOptionsHandler,
        private readonly ProductRepository $productRepository,
        private readonly CategoryRepository $categoryRepository,
        private readonly CounterpartyRepository $counterpartyRepository,
        private readonly WarehouseRepository $warehouseRepository,
    ) {}

    public function filter(): JsonResponse
    {
        return response()->json(
            $this->filterOptionsHandler->handle(),
        );
    }

    public function index(GetFilteredProductsQueryData $query)
    {
        $products = $this->filteredProductsHandler->handle($query);

        return Inertia::render('Products/Index', [
            'products' => ProductResource::collection($products),
            ...$this->filterOptionsHandler->handle(),
        ]);
    }

    public function __invoke(Request $request, string $product): Response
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
}
