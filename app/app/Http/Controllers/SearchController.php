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

        $sortBy = $request->input('sort_by');
        $sortDir = $request->input('sort_dir');

        $allowedSortFields = ['supplier', 'article', 'name', 'price', 'stock'];
        $sortBy = in_array($sortBy, $allowedSortFields, true) ? $sortBy : null;
        $sortDir = in_array($sortDir, ['asc', 'desc'], true) ? $sortDir : null;

        $perPage = (int) $request->input('per_page', 15);
        $allowedPerPage = [15, 25, 50];
        $perPage = in_array($perPage, $allowedPerPage, true) ? $perPage : 15;

        return Inertia::render('search', [
            'query' => $validated['q'],
            'sort_by' => $sortBy,
            'sort_dir' => $sortDir,
            'per_page' => $perPage,
            'products' => Inertia::defer(fn () => $this->fetchResults(
                $validated['q'],
                $perPage,
                (int) $request->input('page', 1),
                $sortBy,
                $sortDir,
            )),
        ]);
    }

    private function fetchResults(string $query, int $perPage, int $page, ?string $sortBy, ?string $sortDir): SearchResultData
    {
        $queryObj = new SearchProductsQuery(
            query: $query,
            perPage: $perPage,
            sort_by: $sortBy,
            sort_dir: $sortDir,
        );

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
                min_price: $product->min_price !== null ? (float) $product->min_price : null,
                in_stock: (int) ($product->total_stock ?? 0) > 0,
                stock_quantity: max(0, (int) ($product->total_stock ?? 0)),
                offer_id: $product->first_offer_id,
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
