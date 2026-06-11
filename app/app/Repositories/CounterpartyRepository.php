<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Data\Product\Option\FilterOptionData;
use GeekCo\CommerceJson\Models\Counterparty;

class CounterpartyRepository extends BaseRepository
{
    public function __construct(Counterparty $model)
    {
        parent::__construct($model);
    }

   
    public function getActiveAsOptions(): array
    {
        return $this->model
            ->where('is_active', true)
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn (Counterparty $c) => new FilterOptionData(
                value: $c->id,
                label: $c->name,
            ))
            ->all();
    }
}
