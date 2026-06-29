<?php

declare(strict_types=1);

namespace App\Models;

use Database\Factories\TransportCompanyFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class TransportCompany extends Model
{
    /** @use HasFactory<TransportCompanyFactory> */
    use HasFactory, HasUuids, SoftDeletes;

    protected $fillable = [
        'is_active',
        'sort',
        'name',
        'description',
        'website',
        'phone',
        'logo',
        'delivery_methods',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'sort' => 'integer',
            'delivery_methods' => 'array',
        ];
    }
}
