<?php

declare(strict_types=1);

namespace App\Handlers\Queries\User;

use App\Queries\User\GetUserOrdersQuery;
use App\Repositories\OrderRepository;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Queries\QueryInterface;

class GetUserOrdersHandler implements QueryHandlerInterface
{
    public function __construct(
        private readonly OrderRepository $orderRepository,
    ) {}

    public function handle(QueryInterface $query): mixed
    {
        if (! $query instanceof GetUserOrdersQuery) {
            throw new \InvalidArgumentException(\sprintf(
                'Expected %s, got %s',
                GetUserOrdersQuery::class,
                $query::class,
            ));
        }

        return $this->orderRepository->findByCounterpartyStatusesPaginated(
            counterpartyId: $query->counterpartyId,
            statuses: $query->getStatuses(),
            perPage: $query->perPage,
        );
    }
}
