<?php

declare(strict_types=1);

namespace App\Data\Product;

use Spatie\LaravelData\Data;

class ManufacturerData extends Data
{
    public function __construct(
        public string $name,
        public ?string $short_name = null,
        public ?string $inn = null,
        public ?string $kpp = null,
        public ?string $ogrn = null,
        public ?string $legal_address_full = null,
        public ?string $country = null,
    ) {}
}
