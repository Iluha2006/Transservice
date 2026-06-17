<?php

declare(strict_types=1);

namespace App\Handlers\Commands\Order;

use App\Commands\Order\CancelOrderCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Repositories\OrderRepository;
use GeekCo\CommerceJson\Enums\OrderStatusEnum;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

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

        return DB::transaction(function () use ($order): void {
            $order->update(['status' => OrderStatusEnum::Cancelled]);

            DB::table('status_history_entries')->insert([
                'id' => (string) Str::uuid(),
                'order_id' => $order->id,
                'status' => OrderStatusEnum::Cancelled->value,
                'changed_at' => now(),
                'changed_by' => 'Пользователь',
            ]);
        });
    }
}
