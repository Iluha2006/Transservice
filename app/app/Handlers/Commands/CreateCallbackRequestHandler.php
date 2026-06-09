<?php

declare(strict_types=1);

namespace App\Handlers\Commands;

use App\Commands\CreateCallbackRequestCommand;
use App\Interfaces\CommandInterface;
use App\Jobs\SendCallbackNotification;

final class CreateCallbackRequestHandler extends BaseCommandHandler
{
    protected function execute(CommandInterface $command): mixed
    {
        assert($command instanceof CreateCallbackRequestCommand);

        SendCallbackNotification::dispatch(
            name: $command->data->name,
            phone: $command->data->phone,
            comment: $command->data->comment,
        );

        return null;
    }
}
