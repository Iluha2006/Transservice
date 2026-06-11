<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Data\Product\Option\FilterOptionData;
use GeekCo\CommerceJson\Models\Warehouse;

class WarehouseRepository extends BaseRepository
{
    public function __construct(Warehouse $model)
    {
        parent::__construct($model);
    }

    public function getActiveAsOptions(): array
    {
        return $this->model
            ->where('is_active', true)
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn (Warehouse $w) => new FilterOptionData(
                value: $w->id,
                label: $w->name,
            ))
            ->all();
    }
}
