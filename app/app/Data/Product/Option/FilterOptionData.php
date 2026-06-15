<?php

declare(strict_types=1);

namespace App\Data\Product\Option;

use Spatie\LaravelData\Data;

class FilterOptionData extends Data
{
    public function __construct(
        public readonly string $value,
        public readonly string $label,
    ) {}
}
