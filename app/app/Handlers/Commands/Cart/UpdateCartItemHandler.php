<?php

declare(strict_types=1);

namespace App\Handlers\Commands\Cart;

use App\Commands\Cart\UpdateCartItemCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Models\CartItem;
use App\Repositories\CartItemRepository;

final class UpdateCartItemHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly CartItemRepository $cartItemRepository,
    ) {}

    protected function execute(CommandInterface $command): CartItem
    {
        assert($command instanceof UpdateCartItemCommand);

        $item = $this->cartItemRepository->findByIdOrFail($command->cartItemId);

        return $this->cartItemRepository->updateQuantity($item, $command->quantity);
    }
}
