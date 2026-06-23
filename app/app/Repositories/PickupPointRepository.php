<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\PickupPoint;
use Illuminate\Database\Eloquent\Collection;

/** @extends BaseRepository<PickupPoint> */
final class PickupPointRepository extends BaseRepository
{
    public function __construct(PickupPoint $model)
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

    /** @return Collection<int, PickupPoint> */
    public function findAll(): Collection
    {
        return $this->newQuery()
            ->orderBy('sort')
            ->get();
    }
}
