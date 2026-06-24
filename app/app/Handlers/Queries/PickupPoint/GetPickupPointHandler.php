<?php

declare(strict_types=1);

namespace App\Handlers\Queries\PickupPoint;

use App\Models\PickupPoint;
use App\Queries\PickupPoint\GetPickupPointQuery;
use App\Repositories\PickupPointRepository;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Queries\QueryInterface;
use InvalidArgumentException;

final readonly class GetPickupPointHandler implements QueryHandlerInterface
{
    public function __construct(
        private PickupPointRepository $repository,
    ) {}

    public function handle(QueryInterface $query): ?PickupPoint
    {
        if (! $query instanceof GetPickupPointQuery) {
            throw new InvalidArgumentException('Expected GetPickupPointQuery');
        }

        return $this->repository->findById($query->id);
    }
}
