<?php

declare(strict_types=1);

namespace App\Data\Product;

use Spatie\LaravelData\Data;

class ProductDetailData extends Data
{
    public function __construct(
        public string $id,
        public string $name,
        public ?string $article = null,
        public ?string $brand = null,
        public ?string $description = null,
        public ?float $price = null,
        public ?float $original_price = null,
        public ?int $discount_percent = null,
        public bool $in_stock = false,
        public int $stock_quantity = 0,
        public ?string $category_name = null,
        public ?string $country = null,
        public ?float $weight = null,
        public ?string $oem_numbers = null,
        /** @var ProductImageData[] */
        public array $images = [],
        /** @var ProductSpecData[] */
        public array $specs = [],
        /** @var string[] */
        public array $compatibility = [],
        /** @var OfferItemData[] */
        public array $offers = [],
        /** @var RecommendationData[] */
        public array $recommendations = [],
        public int $offers_total = 0,
    ) {}
}
