<x-mail::message>

<x-slot:preheader>
Запрос на акт сверки от {{ $data->getUserFullName() }}
</x-slot:preheader>

Поступил запрос на формирование акта сверки взаиморасчётов.

<x-mail::panel>
**Наименование:** {{ $data->counterparty_name }}<br>
@if($data->counterparty_legal_address_full)
**Юридический адрес:** {{ $data->counterparty_legal_address_full }}<br>
@endif
@if($data->counterparty_inn)
**ИНН:** {{ $data->counterparty_inn }}<br>
@endif
@if($data->counterparty_kpp)
**КПП:** {{ $data->counterparty_kpp }}<br>
@endif
@if($data->counterparty_ogrn)
**ОГРН:** {{ $data->counterparty_ogrn }}<br>
@endif

</x-mail::panel>

<x-mail::panel>
**С:** {{ $data->date_from }}<br>
**По:** {{ $data->date_to }}
</x-mail::panel>

<x-mail::panel>
**ФИО:** {{ $data->getUserFullName() }}<br>
**Email для отправки акта:** {{ $data->email }}<br>
@if($data->phone)
**Телефон:** {{ $data->phone }}
@endif
</x-mail::panel>

<x-mail::button :url="'mailto:' . $data->email">
Ответить {{ $data->email }}
</x-mail::button>


</x-mail::message>
