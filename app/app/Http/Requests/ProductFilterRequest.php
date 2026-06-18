<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProductFilterRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'sort_by' => ['sometimes', 'string', 'in:supplier,article,name,price,stock'],
            'sort_dir' => ['sometimes', 'string', 'in:asc,desc'],
            'price_min' => ['sometimes', 'numeric', 'min:0'],
            'price_max' => ['sometimes', 'numeric', 'min:0'],
            'category_id' => ['sometimes', 'string', 'uuid'],
            'partner_id' => ['sometimes', 'string', 'uuid'],
            'warehouse_id' => ['sometimes', 'string', 'uuid'],
            'per_page' => ['sometimes', 'integer', 'in:15,25,50'],
            'page' => ['sometimes', 'integer', 'min:1'],
        ];
    }
}
