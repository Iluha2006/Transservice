<?php

declare(strict_types=1);

namespace App\Handlers\Queries\TransportCompany;

use App\Queries\TransportCompany\ListTransportCompaniesQuery;
use App\Repositories\TransportCompanyRepository;
use GeekCo\CommerceJson\Handlers\Queries\QueryHandlerInterface;
use GeekCo\CommerceJson\Queries\QueryInterface;
use Illuminate\Database\Eloquent\Collection;
use InvalidArgumentException;

final readonly class ListTransportCompaniesHandler implements QueryHandlerInterface
{
    public function __construct(
        private TransportCompanyRepository $repository,
    ) {}

    public function handle(QueryInterface $query): Collection
    {
        if (! $query instanceof ListTransportCompaniesQuery) {
            throw new InvalidArgumentException('Expected ListTransportCompaniesQuery');
        }

        if ($query->onlyActive) {
            return $this->repository->findByIsActive(true);
        }

        return $this->repository->findAll();
    }
}
