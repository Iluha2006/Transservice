<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Data\Search\SearchProductData;
use App\Data\Search\SearchResultData;
use App\Queries\SearchProductsQuery;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use GeekCo\CommerceJson\Data\PaginationData;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class SearchController extends Controller
{
    public function __construct(
        private readonly QueryBusInterface $queryBus,
    ) {}

    public function __invoke(Request $request): Response
    {
        $validated = $request->validate([
            'q' => ['required', 'string', 'max:255'],
        ]);

        $perPage = (int) $request->input('per_page', 20);
        $perPage = min(max($perPage, 10), 100);

        return Inertia::render('search', [
            'query' => $validated['q'],
            'products' => Inertia::defer(fn () => $this->fetchResults(
                $validated['q'],
                $perPage,
                (int) $request->input('page', 1),
            )),
        ]);
    }

    private function fetchResults(string $query, int $perPage, int $page): SearchResultData
    {
        $queryObj = new SearchProductsQuery(query: $query, perPage: $perPage);

        /** @var LengthAwarePaginator $paginator */
        $paginator = $this->queryBus->ask($queryObj);

        $items = $paginator->getCollection()->map(function ($product) {
            return new SearchProductData(
                id: $product->id,
                name: $product->name,
                code: $product->code,
                barcode: $product->barcode,
                brand: $product->manufacturer_brand,
                category: $product->category?->name,
                image: $product->images->first()?->url,
                min_price: $product->min_price !== null ? (float) $product->min_price : null,
                in_stock: (float) ($product->total_stock ?? 0) > 0,
                stock_quantity: max(0, (float) ($product->total_stock ?? 0)),
            );
        })->values()->all();

        return new SearchResultData(
            query: $query,
            pagination: new PaginationData(
                page: $paginator->currentPage(),
                limit: $paginator->perPage(),
                total: $paginator->total(),
                has_next: $paginator->hasMorePages(),
            ),
            items: $items,
        );
    }
}
