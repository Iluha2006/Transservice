<?php

declare(strict_types=1);

namespace App\Data;

use Spatie\LaravelData\Attributes\Validation\AfterOrEqual;
use Spatie\LaravelData\Attributes\Validation\BeforeOrEqual;
use Spatie\LaravelData\Attributes\Validation\Date;
use Spatie\LaravelData\Attributes\Validation\DateFormat;
use Spatie\LaravelData\Attributes\Validation\Email;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Nullable;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Data;

final class ReconciliationRequestData extends Data
{
    public function __construct(
        #[Required, StringType, Date, DateFormat('Y-m-d'), BeforeOrEqual('today')]
        public readonly string $date_from,

        #[Required, StringType, Date, DateFormat('Y-m-d'), AfterOrEqual('date_from'), BeforeOrEqual('today')]
        public readonly string $date_to,

        #[Required, StringType, Email]
        public readonly string $email,

        #[Nullable, StringType, Max(20)]
        public readonly ?string $phone = null,

        public readonly ?string $user_id = null,
        public readonly ?string $counterparty_id = null,

        public readonly ?string $user_name = null,
        public readonly ?string $user_lastname = null,
        public readonly ?string $user_patronymic = null,

        public readonly ?string $counterparty_name = null,
        public readonly ?string $counterparty_legal_address_full = null,

        public readonly ?string $counterparty_inn = null,

        public readonly ?string $counterparty_kpp = null,

        public readonly ?string $counterparty_ogrn = null,

    ) {}

    public function getUserFullName(): string
    {
        return trim(implode(' ', array_filter([$this->user_lastname, $this->user_name, $this->user_patronymic])));
    }

    public static function messages(): array
    {
        return [
            'date_from.required' => 'Укажите дату начала периода',
            'date_from.date_format' => 'Неверный формат даты начала',
            'date_from.before_or_equal' => 'Дата начала не может быть в будущем',
            'date_to.required' => 'Укажите дату окончания периода',
            'date_to.date_format' => 'Неверный формат даты окончания',
            'date_to.after_or_equal' => 'Дата окончания должна быть не раньше даты начала',
            'date_to.before_or_equal' => 'Дата окончания не может быть в будущем',
            'email.required' => 'Укажите email для отправки акта сверки',
            'email.email' => 'Укажите корректный email',
        ];
    }
}
