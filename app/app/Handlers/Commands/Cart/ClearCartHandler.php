<?php

declare(strict_types=1);

namespace App\Handlers\Commands\Cart;

use App\Commands\Cart\ClearCartCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Repositories\CartRepository;

final class ClearCartHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly CartRepository $repository,
    ) {}

    protected function execute(CommandInterface $command): mixed
    {
        assert($command instanceof ClearCartCommand);

        $this->repository->clearCart($command->cart);

        return null;
    }
}
