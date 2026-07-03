<?php

declare(strict_types=1);

namespace App\Data\Search;

use App\Data\Product\OfferItemData;
use Spatie\LaravelData\Data;

class SearchProductData extends Data
{
    public function __construct(
        public string $id,
        public string $name,
        public ?string $code = null,
        public ?string $barcode = null,
        public ?string $brand = null,
        public ?string $category = null,
        public ?string $image = null,
        public ?float $min_price = null,
        public bool $in_stock = false,
        public int $stock_quantity = 0,
        public ?string $offer_id = null,
        public ?string $unit_short_name = null,
        /** @var OfferItemData[] */
        public array $offers = [],
        /** @var self[] */
        public array $analogues = [],
    ) {}
}
