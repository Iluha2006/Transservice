<?php

namespace App\Data\Product;

use Spatie\LaravelData\Data;
use Spatie\LaravelData\Attributes\Validation\Min;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Numeric;
use Spatie\LaravelData\Optional;

class GetFilteredProductsQueryData extends Data
{
    public function __construct(
        #[Max(50)]
        public readonly string|Optional $sort = 'default',  
        
        #[Numeric, Min(0)]
        public readonly ?float $price_min = null,  
        
        #[Numeric, Min(0)]
        public readonly ?float $price_max = null,  
        
      
        public readonly ?string $category_id = null, 
        
        public readonly ?string $partner_id = null,   
        
        public readonly ?string $warehouse_id = null, 
        
        #[Min(1), Max(100)]
        public readonly int $perPage = 20
    ) {}
}