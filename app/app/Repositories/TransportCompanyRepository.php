<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\TransportCompany;
use Illuminate\Database\Eloquent\Collection;

/** @extends BaseRepository<TransportCompany> */
final class TransportCompanyRepository extends BaseRepository
{
    public function __construct(TransportCompany $model)
    {
        parent::__construct($model);
    }

    public function findByIsActive(bool $isActive): Collection
    {
        return $this->newQuery()
            ->where('is_active', $isActive)
            ->orderBy('sort')
            ->get();
    }

    /** @return Collection<int, TransportCompany> */
    public function findAll(): Collection
    {
        return $this->newQuery()
            ->orderBy('sort')
            ->get();
    }
}
