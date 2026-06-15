<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\CartItem;

class CartItemRepository extends BaseRepository
{
    public function __construct(CartItem $model)
    {
        parent::__construct($model);
    }

    public function updateQuantity(CartItem $item, int $quantity): CartItem
    {
        $this->update($item, ['quantity' => max(1, $quantity)]);

        return $item->fresh();
    }
}
