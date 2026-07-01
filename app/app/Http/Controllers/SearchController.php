<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Data\Search\SearchProductData;
use App\Data\Search\SearchResultData;
use App\Queries\Product\GetProductAnalogueQuery;
use App\Queries\SearchProductsQuery;
use App\Services\OfferDataBuilder;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use GeekCo\CommerceJson\Data\PaginationData;
use GeekCo\CommerceJson\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Inertia\Response;

class SearchController extends Controller
{
    public function __construct(
        private readonly QueryBusInterface $queryBus,
        private readonly OfferDataBuilder $offerDataBuilder,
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

        $searchType = $request->input('search_type');
        $allowedSearchTypes = ['exact_number', 'starts_with_number', 'by_name'];
        $searchType = in_array($searchType, $allowedSearchTypes, true) ? $searchType : null;

        return Inertia::render('search', [
            'query' => $validated['q'],
            'search_type' => $searchType,
            'sort_by' => $sortBy,
            'sort_dir' => $sortDir,
            'per_page' => $perPage,
            'products' => Inertia::defer(fn () => $this->fetchResults(
                $validated['q'],
                $perPage,
                $sortBy,
                $sortDir,
                $searchType,
            )),
        ]);
    }

    private function fetchResults(string $query, int $perPage, ?string $sortBy, ?string $sortDir, ?string $searchType = null): SearchResultData
    {
        $queryObj = new SearchProductsQuery(
            query: $query,
            perPage: $perPage,
            sort_by: $sortBy,
            sort_dir: $sortDir,
            searchType: $searchType,
        );

        /** @var LengthAwarePaginator $paginator */
        $paginator = $this->queryBus->ask($queryObj);

        $analogues = $this->loadAnalogues($paginator, $searchType);

        $items = $paginator->getCollection()
            ->map(fn (Product $product) => $this->mapToSearchProductData($product))
            ->values()
            ->all();

        return new SearchResultData(
            query: $query,
            pagination: new PaginationData(
                page: $paginator->currentPage(),
                limit: $paginator->perPage(),
                total: $paginator->total(),
                has_next: $paginator->hasMorePages(),
            ),
            items: $items,
            analogues: $analogues,
        );
    }

    /** @return SearchProductData[] */
    private function loadAnalogues(LengthAwarePaginator $paginator, ?string $searchType): array
    {
        if ($searchType !== 'exact_number') {
            return [];
        }

        $firstProduct = $paginator->getCollection()->first();

        if ($firstProduct === null) {
            return [];
        }

        $analogueProduct = $this->queryBus->ask(new GetProductAnalogueQuery($firstProduct->id));

        if ($analogueProduct === null) {
            return [];
        }

        return $analogueProduct->analogues
            ->map(fn (Product $a) => $this->mapToSearchProductData($a))
            ->values()
            ->all();
    }

    private function mapToSearchProductData(Product $product): SearchProductData
    {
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
            unit_short_name: $product->unit_short_name,
            offers: $this->offerDataBuilder->buildProductOffersOnly($product),
        );
    }
}
