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
        public ?float $dimensions_length = null,
        public ?float $dimensions_width = null,
        public ?float $dimensions_height = null,
        public ?string $unit_short_name = null,
        public ?string $oem_numbers = null,
        public ?float $tax_rate = null,
        public ?ManufacturerData $manufacturer = null,
        /** @var ProductVariantData[] */
        public array $variants = [],
        /** @var ProductComponentData[] */
        public array $components = [],
        /** @var CustomAttributeData[] */
        public array $custom_attributes = [],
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
