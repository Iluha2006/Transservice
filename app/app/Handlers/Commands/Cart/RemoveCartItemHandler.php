<?php

declare(strict_types=1);

namespace App\Handlers\Commands\Cart;

use App\Commands\Cart\RemoveCartItemCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Repositories\CartItemRepository;
use App\Support\CartCache;

final class RemoveCartItemHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly CartItemRepository $cartItemRepository,
    ) {}

    protected function execute(CommandInterface $command): mixed
    {
        assert($command instanceof RemoveCartItemCommand);

        $item = $this->cartItemRepository->findByIdOrFail($command->cartItemId);

        $result = $this->cartItemRepository->delete($item);

        CartCache::forget($item->cart->user_id);

        return $result;
    }
}
