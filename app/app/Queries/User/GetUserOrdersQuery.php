<?php

declare(strict_types=1);

namespace App\Queries\User;

use GeekCo\CommerceJson\Enums\OrderStatusEnum;
use GeekCo\CommerceJson\Queries\Query;

class GetUserOrdersQuery extends Query
{
    private const array STATUS_GROUPS = [
        'active' => [
            OrderStatusEnum::New,
            OrderStatusEnum::Confirmed,
            OrderStatusEnum::Processing,
            OrderStatusEnum::Shipped,
        ],
        'completed' => [
            OrderStatusEnum::Delivered,
            OrderStatusEnum::Refunded,
        ],
        'cancelled' => [
            OrderStatusEnum::Cancelled,
        ],
    ];

    public function __construct(
        public string $counterpartyId,
        public string $statusGroup = 'active',
        public int $perPage = 20,
    ) {
        if (! isset(self::STATUS_GROUPS[$statusGroup])) {
            throw new \InvalidArgumentException("Invalid status group: {$statusGroup}");
        }
    }

    public function getStatuses(): array
    {
        return array_map(
            fn (OrderStatusEnum $s) => $s->value,
            self::STATUS_GROUPS[$this->statusGroup],
        );
    }
}
