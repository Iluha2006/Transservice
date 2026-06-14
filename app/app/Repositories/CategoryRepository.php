<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Data\Product\Option\FilterOptionData;
use GeekCo\CommerceJson\Models\Category;

class CategoryRepository extends BaseRepository
{
    public function __construct(Category $model)
    {
        parent::__construct($model);
    }

    public function getActiveAsOptions(): array
    {
        return $this->model
            ->where('is_active', true)
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn (Category $category) => new FilterOptionData(
                value: $category->id,
                label: $category->name,
            ))
            ->all();
    }
}
