<?php

declare(strict_types=1);

namespace App\Handlers\Commands;

use App\Commands\CreateReconciliationRequestCommand;
use App\Interfaces\CommandInterface;
use App\Jobs\SendReconciliationRequest;

final class CreateReconciliationRequestHandler extends BaseCommandHandler
{
    protected function execute(CommandInterface $command): mixed
    {
        assert($command instanceof CreateReconciliationRequestCommand);

        $user = $command->getUser();
        $counterparty = $user?->counterparty;

        if ($user === null || $counterparty === null) {
            throw new \RuntimeException('Пользователь или контрагент не найден');
        }

        $data = $command->data;
        $data->user_id = (string) $user->id;
        $data->counterparty_id = (string) $counterparty->id;
        $data->user_name = $user->name;
        $data->user_lastname = $user->lastname;
        $data->user_patronymic = $user->patronymic;
        $data->counterparty_name = $counterparty->name;
        $data->counterparty_short_name = $counterparty->short_name;
        $data->counterparty_legal_address_full = $counterparty->legal_address_full;
        $data->counterparty_inn = $counterparty->inn;
        $data->counterparty_kpp = $counterparty->kpp;

        SendReconciliationRequest::dispatch($data);

        return null;
    }
}
