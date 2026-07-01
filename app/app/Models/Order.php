<?php

declare(strict_types=1);

namespace App\Models;

use App\Models\Concerns\HasStatusHistory;
use GeekCo\CommerceJson\Models\Order as CommerceJsonOrder;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Order extends CommerceJsonOrder
{
    use HasStatusHistory;

    protected $fillable = [
        'id',
        'number',
        'external_id',
        'status',
        'document_type',
        'role',
        'base_currency',
        'exchange_rate',
        'payment_terms',
        'counterparty_id',
        'warehouse_id',
        'comment',
        'customer_name',
        'customer_phone',
        'customer_email',
        'customer_counterparty_id',
        'delivery_type',
        'delivery_address_country',
        'delivery_address_region',
        'delivery_address_district',
        'delivery_address_city',
        'delivery_address_street',
        'delivery_address_house',
        'delivery_address_building',
        'delivery_address_apartment',
        'delivery_address_postal_code',
        'delivery_address_full',
        'delivery_method_id',
        'delivery_method_name',
        'delivery_cost_amount',
        'delivery_cost_currency',
        'delivery_tracking_number',
        'delivery_shipped_at',
        'delivery_estimated_date',
        'payment_type',
        'payment_paid_amount',
        'payment_paid_currency',
        'payment_paid_at',
        'payment_method_name',
        'payment_card_number',
        'payment_card_holder',
        'payment_card_expiry',
        'totals_subtotal_amount',
        'totals_subtotal_currency',
        'totals_total_amount',
        'totals_total_currency',
        'totals_vat_amount',
        'totals_vat_currency',
        'totals_discount_amount',
        'totals_discount_currency',
        'order_items_count',
        'order_items_total_quantity',
        'editable',
        'imported_at',
        'custom_attributes',
        'pickup_point_id',
        'transport_company_id',
        'delivery_details',
    ];

    protected function casts(): array
    {
        return array_merge(parent::casts(), [
            'delivery_details' => 'array',
        ]);
    }

    public function transportCompany(): BelongsTo
    {
        return $this->belongsTo(TransportCompany::class);
    }

    public function pickupPoint(): BelongsTo
    {
        return $this->belongsTo(PickupPoint::class);
    }
}
