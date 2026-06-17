<?php

declare(strict_types=1);

namespace App\Listeners;

use GeekCo\CommerceJson\Events\ProductsImported;
use Illuminate\Support\Facades\Cache;

final readonly class ProductCacheInvalidator
{
    private const array CACHE_KEYS = [
        'product_filter_options',
        'product_price_min',
        'product_price_max',
    ];

    public function handle(ProductsImported $event): void
    {
        foreach (self::CACHE_KEYS as $key) {
            Cache::forget($key);
        }
    }
}
