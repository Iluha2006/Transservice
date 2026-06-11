<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Data\Product\GetFilteredProductsQueryData;
use App\Http\Resources\ProductResource;
use App\Queries\Product\GetFilteredProductsHandler;
use App\Queries\Product\GetFilterOptionsQuery;
use App\Queries\Product\GetProductDetailQuery;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use GeekCo\CommerceJson\Models\Product as ModelsProduct;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function __construct(
        private readonly QueryBusInterface $queryBus,
    ) {}

    /**
     * Главная страница товаров (список)
     */
    public function index()
    {
        $products = ModelsProduct::with([
                'offers.stocks',      
                'offers.prices',      
            ])
            ->where('is_active', true)
            ->paginate(20);
        
        $optionsHandler = app(GetFilterOptionsQuery::class);
        $options = $optionsHandler->handle();
        
        return Inertia::render('Products/Index', [
            'products' => ProductResource::collection($products),
            ...$options
        ]);
    }
    
   
    public function filter(
        GetFilteredProductsQueryData $query,  
        GetFilteredProductsHandler $productsHandler,
        GetFilterOptionsQuery $optionsHandler
    ) {
        $products = $productsHandler->handle($query);
        $options = $optionsHandler->handle();
        
        return Inertia::render('Products/Index', [
            'products' => ProductResource::collection($products), 
            ...$options 
        ]);
    }
    
    /**
     * Детальная страница товара (один товар)
     */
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