<?php

declare(strict_types=1);

namespace App\Handlers\Queries\PickupPoint;

use App\Queries\PickupPoint\ListPickupPointsQuery;
use App\Repositories\PickupPointRepository;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Queries\QueryInterface;
use Illuminate\Database\Eloquent\Collection;
use InvalidArgumentException;

final readonly class ListPickupPointsHandler implements QueryHandlerInterface
{
    public function __construct(
        private PickupPointRepository $repository,
    ) {}

    public function handle(QueryInterface $query): Collection
    {
        if (! $query instanceof ListPickupPointsQuery) {
            throw new InvalidArgumentException('Expected ListPickupPointsQuery');
        }

        if ($query->onlyActive) {
            return $this->repository->findByIsActive(true);
        }

        return $this->repository->findAll();
    }
}
