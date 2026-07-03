<?php

declare(strict_types=1);

namespace App\Handlers\Commands;

use App\Commands\CreateReconciliationRequestCommand;
use App\Interfaces\CommandInterface;
use App\Jobs\SendReconciliationNotification;

final class CreateReconciliationRequestHandler extends BaseCommandHandler
{
    protected function execute(CommandInterface $command): mixed
    {
        if (! $command instanceof CreateReconciliationRequestCommand) {
            throw new \InvalidArgumentException(sprintf(
                'Expected %s, got %s',
                CreateReconciliationRequestCommand::class,
                $command::class,
            ));
        }

        $data = $command->data;

        if ($data->counterparty_id === null) {
            throw new \RuntimeException('Пользователь или контрагент не найден');
        }

        SendReconciliationNotification::dispatch($data);

        return null;
    }
}
