<?php

declare(strict_types=1);

namespace App\Handlers\Queries\Cart;

use App\Models\Cart;
use App\Queries\Cart\GetCartQuery;
use App\Repositories\CartRepository;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Queries\QueryInterface;

final readonly class GetCartHandler implements QueryHandlerInterface
{
    public function __construct(
        private CartRepository $repository,
    ) {}

    public function handle(QueryInterface $query): ?Cart
    {
        assert($query instanceof GetCartQuery);

        if (! $query->userId) {
            return null;
        }

        $cart = $this->repository->findForUser($query->userId);

        if (! $query->loadRelations) {
            return $cart?->load(['items' => fn ($q) => $q->orderBy('id')]);
        }

        return $cart?->load(['items' => fn ($q) => $q->orderBy('id')
            ->with(['warehouse', 'offer.stocks.warehouse', 'offer.product']),
        ]);
    }
}
