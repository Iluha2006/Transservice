<?php

declare(strict_types=1);

namespace App\Handlers\Queries\TransportCompany;

use App\Models\TransportCompany;
use App\Queries\TransportCompany\GetTransportCompanyQuery;
use App\Repositories\TransportCompanyRepository;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Queries\QueryInterface;
use InvalidArgumentException;

final readonly class GetTransportCompanyHandler implements QueryHandlerInterface
{
    public function __construct(
        private TransportCompanyRepository $repository,
    ) {}

    public function handle(QueryInterface $query): ?TransportCompany
    {
        if (! $query instanceof GetTransportCompanyQuery) {
            throw new InvalidArgumentException('Expected GetTransportCompanyQuery');
        }

        return $this->repository->findById($query->id);
    }
}
