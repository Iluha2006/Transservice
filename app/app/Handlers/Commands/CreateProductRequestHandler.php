<?php

declare(strict_types=1);

namespace App\Handlers\Commands;

use App\Commands\CreateProductRequestCommand;
use App\Interfaces\CommandInterface;
use App\Jobs\SendProductRequestNotification;
use App\Repositories\CounterpartyRepository;
use App\Repositories\UserRepository;
use Illuminate\Support\Facades\Log;

final class CreateProductRequestHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly UserRepository $userRepository,
        private readonly CounterpartyRepository $counterpartyRepository,
    ) {}

    protected function execute(CommandInterface $command): mixed
    {
        assert($command instanceof CreateProductRequestCommand);

        Log::channel('form')->info('Product request submitted', [
            'product_name' => $command->data->product_name,
            'product_article' => $command->data->product_article,
            'email' => $command->data->email,
            'phone' => $command->data->phone,
            'quantity' => $command->data->quantity,
            'warehouse' => $command->data->warehouse,
            'ip' => request()->ip(),
        ]);

        $user = $this->userRepository->findByEmail($command->data->email);

        if ($user !== null && $user->counterparty_id !== null) {
            $counterparty = $this->counterpartyRepository->findById($user->counterparty_id);

            if ($counterparty !== null) {
                $command->data->counterparty_name = $counterparty->name ?? $counterparty->title ?? null;
                $command->data->counterparty_inn = $counterparty->inn ?? null;
                $command->data->counterparty_kpp = $counterparty->kpp ?? null;
                $command->data->counterparty_ogrn = $counterparty->ogrn ?? null;
            }
        }

        SendProductRequestNotification::dispatch($command->data);

        return null;
    }
}
