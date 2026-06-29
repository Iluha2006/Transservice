<?php

declare(strict_types=1);

namespace App\Handlers\Commands\Counterparty;

use App\Enums\UserStatusEnum;
use App\Mail\CounterpartyLinkedMail;
use App\Repositories\UserRepository;
use GeekCo\CommerceJson\Commands\CommandInterface;
use GeekCo\CommerceJson\Commands\UpsertCounterpartyCommand;
use GeekCo\CommerceJson\Enums\ContactTypeEnum;
use GeekCo\CommerceJson\Handlers\Commands\CommandHandlerInterface;
use GeekCo\CommerceJson\Handlers\Commands\UpsertCounterpartyCommandHandler;
use GeekCo\CommerceJson\Models\BankAccount;
use GeekCo\CommerceJson\Models\Contact;
use GeekCo\CommerceJson\Models\CustomAttribute;
use GeekCo\CommerceJson\Models\Representative;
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
class UpsertCounterpartyHandler implements CommandHandlerInterface
{
    public function __construct(
        private readonly CounterpartyRepository $repository,
        private readonly UserRepository $userRepository,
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
            $this->syncBankAccounts($counterparty, $data->bank_accounts);
            $this->syncRepresentatives($counterparty, $data->representatives);
            $this->syncCustomAttributes($counterparty, $data->custom_attributes);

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

    private function syncBankAccounts(mixed $counterparty, ?array $bankAccounts): void
    {
        if ($bankAccounts === null) {
            return;
        }

        $counterparty->bankAccounts()->delete();

        foreach ($bankAccounts as $data) {
            $account = new BankAccount;
            $account->counterparty_id = $counterparty->id;
            $account->bank_name = $data->bank_name;
            $account->bik = $data->bik;
            $account->account = $data->account;
            $account->corr_account = $data->corr_account;
            $account->swift = $data->swift;
            $account->is_default = $data->is_default ?? false;
            $account->save();
        }
    }

    private function syncRepresentatives(mixed $counterparty, ?array $representatives): void
    {
        if ($representatives === null) {
            return;
        }

        $counterparty->representatives()->delete();

        foreach ($representatives as $data) {
            $rep = new Representative;
            $rep->counterparty_id = $counterparty->id;
            $rep->name = $data->name;
            $rep->relation = $data->relation;
            $rep->phone = $data->phone;
            $rep->email = $data->email;
            $rep->position = $data->position;
            $rep->save();
        }
    }

    private function syncCustomAttributes(mixed $counterparty, ?array $customAttributes): void
    {
        if ($customAttributes === null) {
            return;
        }

        $counterparty->customAttributes()->delete();

        foreach ($customAttributes as $data) {
            $attr = new CustomAttribute;
            $attr->attributable_type = $counterparty->getMorphClass();
            $attr->attributable_id = $counterparty->id;
            $attr->key = $data->key;

            $value = $data->value;
            if (is_bool($value)) {
                $attr->value_boolean = $value;
            } elseif (is_numeric($value)) {
                $attr->value_number = (float) $value;
            } elseif (is_array($value) || is_object($value)) {
                $attr->value_json = $value;
            } else {
                $attr->value_string = (string) $value;
            }

            $attr->save();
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
