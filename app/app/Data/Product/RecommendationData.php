<?php

declare(strict_types=1);

namespace App\Data\Product;

use Spatie\LaravelData\Data;

class RecommendationData extends Data
{
    public function __construct(
        public string $id,
        public string $name,
        public ?string $offer_id = null,
        public ?string $article = null,
        public ?string $brand = null,
        public ?float $price = null,
        public ?string $image = null,
    ) {}
}
