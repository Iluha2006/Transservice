<?php

declare(strict_types=1);

namespace App\Handlers\Commands\Order;

use App\Commands\Order\CancelOrderCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Repositories\OrderRepository;
use GeekCo\CommerceJson\Enums\OrderStatusEnum;
use Illuminate\Support\Facades\DB;

final class CancelOrderHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly OrderRepository $orderRepository,
    ) {}

    protected function execute(CommandInterface $command): mixed
    {
        if (! $command instanceof CancelOrderCommand) {
            throw new \InvalidArgumentException(\sprintf(
                'Expected %s, got %s',
                CancelOrderCommand::class,
                $command::class,
            ));
        }

        $user = $command->getUser();

        if ($user === null || $user->counterparty_id === null) {
            throw new \RuntimeException('Пользователь не найден или не привязан к контрагенту');
        }

        $order = $this->orderRepository->findByUuidForUser(
            id: $command->orderId,
            counterpartyId: $user->counterparty_id,
        );

        if ($order === null) {
            throw new \RuntimeException('Заказ не найден');
        }

        if (! $order->status->canTransitionTo(OrderStatusEnum::Cancelled)) {
            throw new \RuntimeException('Заказ нельзя отменить в текущем статусе');
        }

        return DB::transaction(function () use ($order, $user): bool {
            $order->changedBy = $user->getFullName() ?: $user->email;

            return $order->update(['status' => OrderStatusEnum::Cancelled]);
        });
    }
}
