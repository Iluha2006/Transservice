<?php

declare(strict_types=1);

namespace App\Models\Concerns;

use GeekCo\CommerceJson\Models\Order as OrderModelContract;
use GeekCo\CommerceJson\Models\StatusHistoryEntry;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

trait HasStatusHistory
{
    public ?string $changedBy = null;

    protected static function bootHasStatusHistory(): void
    {
        static::saving(function (self $order) {
            self::handleStatusChange($order);
        });
    }

    public static function handleStatusChange(OrderModelContract $order): void
    {
        if (! $order->exists || ! $order->isDirty('status')) {
            return;
        }

        $entry = new StatusHistoryEntry;
        $entry->id = (string) Str::uuid();
        $entry->order_id = $order->id;
        $entry->status = $order->status->value;
        $entry->changed_at = now();
        $entry->changed_by = $order->changedBy ?? static::resolveChangedBy();
        $entry->save();
    }

    public static function resolveChangedBy(): string
    {
        if (Auth::check()) {
            $user = Auth::user();

            return $user->getFullName() ?: $user->email;
        }

        return '1С';
    }
}
