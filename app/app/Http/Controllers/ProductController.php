<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Queries\Product\GetProductDetailQuery;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function __construct(
        private readonly QueryBusInterface $queryBus,
    ) {}

    public function __invoke(Request $request, string $product): Response
    {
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
