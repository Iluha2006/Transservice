<?php

declare(strict_types=1);

use App\Enums\UserStatusEnum;
use App\Mail\CounterpartyLinkedMail;
use App\Models\User;
use GeekCo\CommerceJson\Commands\UpsertCounterpartyCommand;
use GeekCo\CommerceJson\Data\ContactData;
use GeekCo\CommerceJson\Data\CounterpartyData;
use GeekCo\CommerceJson\Enums\ContactTypeEnum;
use GeekCo\CommerceJson\Enums\CounterpartyTypeEnum;
use GeekCo\CommerceJson\Models\Contact;
use GeekCo\CommerceJson\Models\Counterparty;
use Illuminate\Support\Facades\Bus;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

use function Pest\Laravel\assertDatabaseHas;

beforeEach(function () {
    Mail::fake();
});

it('upserts counterparty and links user by email', function () {
    $email = 'user@example.com';
    $user = User::factory()->create([
        'email' => $email,
        'counterparty_id' => null,
        'status' => UserStatusEnum::Inactive,
        'password' => null,
    ]);

    $counterpartyId = (string) Str::uuid();

    $contactData = new ContactData(
        type: ContactTypeEnum::Email,
        value: $email,
        comment: null,
    );

    $counterpartyData = new CounterpartyData(
        id: $counterpartyId,
        name: 'ООО Тест',
        type: CounterpartyTypeEnum::LegalEntity,
        inn: '7701234567',
        contacts: [$contactData],
    );

    Bus::dispatch(new UpsertCounterpartyCommand($counterpartyData));

    assertDatabaseHas('counterparties', [
        'id' => $counterpartyId,
        'name' => 'ООО Тест',
    ]);

    assertDatabaseHas('contacts', [
        'counterparty_id' => $counterpartyId,
        'type' => ContactTypeEnum::Email->value,
        'value' => $email,
    ]);

    $user->refresh();
    expect($user->counterparty_id)->toBe($counterpartyId)
        ->and($user->status)->toBe(UserStatusEnum::Active);

    Mail::assertSent(CounterpartyLinkedMail::class, function ($mail) use ($user) {
        return $mail->user->id === $user->id;
    });
});

it('skips user with existing counterparty', function () {
    $existingCounterparty = Counterparty::factory()->create();
    $email = 'linked@example.com';
    $user = User::factory()->create([
        'email' => $email,
        'counterparty_id' => $existingCounterparty->id,
        'status' => UserStatusEnum::Active,
    ]);

    $newCounterpartyId = (string) Str::uuid();

    $contactData = new ContactData(
        type: ContactTypeEnum::Email,
        value: $email,
        comment: null,
    );

    $counterpartyData = new CounterpartyData(
        id: $newCounterpartyId,
        name: 'ООО Новый',
        type: CounterpartyTypeEnum::LegalEntity,
        inn: '7701234567',
        contacts: [$contactData],
    );

    Bus::dispatch(new UpsertCounterpartyCommand($counterpartyData));

    $user->refresh();
    expect($user->counterparty_id)->toBe($existingCounterparty->id)
        ->and($user->status)->toBe(UserStatusEnum::Active);

    Mail::assertNothingSent();
});

it('replaces contacts on re-import', function () {
    $email = 'user@example.com';
    $user = User::factory()->create([
        'email' => $email,
        'counterparty_id' => null,
        'status' => UserStatusEnum::Inactive,
    ]);

    $counterpartyId = (string) Str::uuid();

    $contactData = new ContactData(
        type: ContactTypeEnum::Email,
        value: $email,
        comment: null,
    );

    $counterpartyData = new CounterpartyData(
        id: $counterpartyId,
        name: 'ООО Тест',
        type: CounterpartyTypeEnum::LegalEntity,
        inn: '7701234567',
        contacts: [$contactData],
    );

    Bus::dispatch(new UpsertCounterpartyCommand($counterpartyData));

    expect(Contact::where('counterparty_id', $counterpartyId)->count())->toBe(1);

    $newEmail = 'new@example.com';
    $newContactData = new ContactData(
        type: ContactTypeEnum::Email,
        value: $newEmail,
        comment: null,
    );

    $counterpartyDataUpdated = new CounterpartyData(
        id: $counterpartyId,
        name: 'ООО Тест Обновлённый',
        type: CounterpartyTypeEnum::LegalEntity,
        inn: '7701234567',
        contacts: [$newContactData],
    );

    Bus::dispatch(new UpsertCounterpartyCommand($counterpartyDataUpdated));

    expect(Contact::where('counterparty_id', $counterpartyId)->count())->toBe(1);

    $contact = Contact::where('counterparty_id', $counterpartyId)->first();
    expect($contact->value)->toBe($newEmail);

    $user->refresh();
    expect($user->counterparty_id)->toBeNull()
        ->and($user->status)->toBe(UserStatusEnum::Inactive);
});
