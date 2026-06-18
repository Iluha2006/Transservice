<?php

declare(strict_types=1);

namespace App\Handlers\Queries\User;

use App\Queries\User\GetOrderDetailQuery;
use App\Repositories\OrderRepository;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Queries\QueryInterface;

class GetOrderDetailHandler implements QueryHandlerInterface
{
    public function __construct(
        private readonly OrderRepository $orderRepository,
    ) {}

    public function handle(QueryInterface $query): mixed
    {
        if (! $query instanceof GetOrderDetailQuery) {
            throw new \InvalidArgumentException(\sprintf(
                'Expected %s, got %s',
                GetOrderDetailQuery::class,
                $query::class,
            ));
        }

        return $this->orderRepository->findByUuidForUser(
            id: $query->orderId,
            counterpartyId: $query->counterpartyId,
        );
    }
}
