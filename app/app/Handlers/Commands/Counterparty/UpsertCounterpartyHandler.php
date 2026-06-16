<?php

declare(strict_types=1);

namespace App\Handlers\Commands\Counterparty;

use App\Enums\UserStatusEnum;
use App\Mail\CounterpartyLinkedMail;
use App\Repositories\UserRepository;
use GeekCo\CommerceJson\Commands\CommandInterface;
use GeekCo\CommerceJson\Commands\UpsertCounterpartyCommand;
use GeekCo\CommerceJson\Enums\ContactTypeEnum;
use GeekCo\CommerceJson\Handlers\Commands\UpsertCounterpartyCommandHandler;
use GeekCo\CommerceJson\Models\Contact;
use GeekCo\CommerceJson\Repositories\CounterpartyRepository;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

/**
 * Переопределяет пакетный UpsertCounterpartyCommandHandler.
 *
 * Добавляет синхронизацию контактов (удаление старых, создание из DTO)
 * и автоматическую привязку пользователя по email среди контактов типа Email.
 *
 * @see UpsertCounterpartyCommandHandler
 */
readonly class UpsertCounterpartyHandler
{
    public function __construct(
        private CounterpartyRepository $repository,
        private UserRepository $userRepository,
    ) {}

    public function handle(CommandInterface $command): mixed
    {
        assert($command instanceof UpsertCounterpartyCommand);

        return DB::transaction(function () use ($command) {
            $data = $command->counterpartyData;

            $counterpartyData = $data->toArray();
            unset(
                $counterpartyData['contacts'],
                $counterpartyData['bank_accounts'],
                $counterpartyData['representatives'],
                $counterpartyData['custom_attributes'],
            );

            $counterparty = $this->repository->updateOrCreate(
                ['id' => $data->id],
                $counterpartyData
            );

            $this->syncContacts($counterparty, $data->contacts);

            $this->linkUserByEmail($counterparty);

            return $counterparty;
        });
    }

    private function syncContacts(mixed $counterparty, ?array $contacts): void
    {
        if ($contacts === null) {
            return;
        }

        $counterparty->contacts()->delete();

        foreach ($contacts as $contactData) {
            $contact = new Contact;
            $contact->id = (string) Str::uuid();
            $contact->counterparty_id = $counterparty->id;
            $contact->type = $contactData->type;
            $contact->value = $contactData->value;
            $contact->comment = $contactData->comment;
            $contact->save();
        }
    }

    private function linkUserByEmail(mixed $counterparty): void
    {
        $emails = $counterparty->contacts()
            ->where('type', ContactTypeEnum::Email)
            ->pluck('value');

        $users = $this->userRepository->findByCounterpartyId($counterparty->id);
        foreach ($users as $user) {
            if (! $emails->contains($user->email)) {
                $user->counterparty_id = null;
                $user->status = UserStatusEnum::Inactive;
                $user->save();
            }
        }

        foreach ($emails as $email) {
            $user = $this->userRepository->findByEmail($email);

            if ($user === null || $user->counterparty_id !== null) {
                continue;
            }

            $user->counterparty_id = $counterparty->id;
            $user->status = UserStatusEnum::Active;
            $user->save();

            Mail::to($user)->send(new CounterpartyLinkedMail($user));
        }
    }
}
