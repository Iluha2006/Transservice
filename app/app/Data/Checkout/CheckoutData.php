<?php

declare(strict_types=1);

namespace App\Data\Checkout;

use App\Enums\TransportDeliveryMethod;
use GeekCo\CommerceJson\Enums\DeliveryMethodEnum;
use Illuminate\Validation\Validator;
use Spatie\LaravelData\Attributes\Validation\Email;
use Spatie\LaravelData\Attributes\Validation\Enum;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Required;
use Spatie\LaravelData\Attributes\Validation\StringType;
use Spatie\LaravelData\Attributes\Validation\Uuid;
use Spatie\LaravelData\Data;

final class CheckoutData extends Data
{
    public function __construct(
        #[Required, StringType, Max(255)]
        public readonly string $name,

        #[Required, StringType, Max(20)]
        public readonly string $phone,

        #[Required, Email, Max(255)]
        public readonly string $email,

        #[Required, Enum(DeliveryMethodEnum::class)]
        public readonly DeliveryMethodEnum $delivery_type,

        #[StringType, Max(1000)]
        public readonly ?string $delivery_address = null,

        #[StringType, Max(2000)]
        public readonly ?string $comment = null,

        #[Uuid]
        public readonly ?string $pickup_point_id = null,

        #[Uuid]
        public readonly ?string $transport_company_id = null,

        #[Enum(TransportDeliveryMethod::class)]
        public readonly ?TransportDeliveryMethod $transport_delivery_method = null,
    ) {}

    public static function attributes(): array
    {
        return [
            'delivery_type' => 'Способ получения',
            'name' => 'Полное имя',
            'phone' => 'Телефон',
            'email' => 'Email',
            'delivery_address' => 'Адрес доставки',
            'pickup_point_id' => 'Пункт самовывоза',
            'transport_company_id' => 'Транспортная компания',
            'transport_delivery_method' => 'Способ доставки',
        ];
    }

    public static function withValidator(Validator $validator): void
    {
        $validator->after(function ($validator) {
            $data = $validator->getData();

            $deliveryType = DeliveryMethodEnum::tryFrom($data['delivery_type'] ?? '');

            if ($deliveryType === DeliveryMethodEnum::Pickup && empty($data['pickup_point_id'])) {
                $validator->errors()->add('pickup_point_id', 'Выберите пункт самовывоза');
            }

            if ($deliveryType === DeliveryMethodEnum::TransportCompany) {
                if (empty($data['transport_company_id'])) {
                    $validator->errors()->add('transport_company_id', 'Выберите транспортную компанию');
                }

                if (empty($data['transport_delivery_method'])) {
                    $validator->errors()->add('transport_delivery_method', 'Выберите способ доставки');
                }

                $deliveryMethod = $data['transport_delivery_method'] ?? '';

                if ($deliveryMethod === 'door' && empty($data['delivery_address'])) {
                    $validator->errors()->add('delivery_address', 'Укажите адрес доставки');
                }

                if ($deliveryMethod === 'terminal' && empty($data['delivery_address'])) {
                    $validator->errors()->add('delivery_address', 'Укажите адрес терминала');
                }
            }
        });
    }
}
