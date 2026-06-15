<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Data\Product\GetFilteredProductsQueryData;
use App\Data\Product\ProductData;
use App\Handlers\Queries\Product\GetFilteredProductsHandler;
use App\Handlers\Queries\Product\GetFilterOptionsHandler;
use App\Queries\Product\GetProductDetailQuery;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use GeekCo\CommerceJson\Models\Product as ModelsProduct;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\LaravelData\PaginatedDataCollection;

class ProductController extends Controller
{
    public function __construct(
        private readonly QueryBusInterface $queryBus,
    ) {}

    public function index()
    {
        $products = ModelsProduct::with([
            'offers.stocks',
            'offers.prices',
        ])
            ->where('is_active', true)
            ->paginate(20);

        $optionsHandler = app(GetFilterOptionsHandler::class);
        $options = $optionsHandler->handle();

        return Inertia::render('Products/Index', [
            'products' => ProductData::collect($products, PaginatedDataCollection::class),
            ...$options->toArray(),
        ]);
    }

    public function filter(
        GetFilteredProductsQueryData $query,
        GetFilteredProductsHandler $productsHandler,
        GetFilterOptionsHandler $optionsHandler
    ) {
        $products = $productsHandler->handle($query);
        $options = $optionsHandler->handle();

        return Inertia::render('Products/Index', [
            'products' => ProductData::collect($products, PaginatedDataCollection::class),
            ...$options->toArray(),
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
