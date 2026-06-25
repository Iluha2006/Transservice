<?php

declare(strict_types=1);

namespace App\Models;

use GeekCo\CommerceJson\Enums\CurrencyEnum;
use GeekCo\CommerceJson\Models\Offer;
use GeekCo\CommerceJson\Models\Warehouse;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CartItem extends Model
{
    protected $fillable = [
        'cart_id',
        'offer_id',
        'warehouse_id',
        'quantity',
        'price_amount',
        'price_currency',
    ];

    protected function casts(): array
    {
        return [
            'quantity' => 'integer',
            'price_amount' => 'decimal:2',
            'price_currency' => CurrencyEnum::class,
        ];
    }

    public function cart(): BelongsTo
    {
        return $this->belongsTo(Cart::class);
    }

    public function offer(): BelongsTo
    {
        return $this->belongsTo(Offer::class);
    }

    public function warehouse(): BelongsTo
    {
        return $this->belongsTo(Warehouse::class);
    }

    public function getSubtotalAttribute(): float
    {
        return (float) ($this->price_amount * $this->quantity);
    }
}
