<x-mail::message>

<x-slot:preheader>
Новый запрос на товар: {{ $data->product_name }}
</x-slot:preheader>

# Запрос на товар

Поступил новый запрос на товар от {{ $data->email }}.

<x-mail::panel>
**Наименование:** {{ $data->product_name }}

**Артикул:** {{ $data->product_article }}
@if($data->warehouse)

**Склад:** {{ $data->warehouse }}
@endif

**Контакты:**
- Email: {{ $data->email }}
- Телефон: {{ $data->phone }}

**Желаемое количество:** {{ $data->quantity }} {{ $data->unit_short_name ?? 'шт.' }}
</x-mail::panel>

@if($data->counterparty_name)
<x-mail::panel>
**Контрагент:** {{ $data->counterparty_name }}<br>
@if($data->counterparty_inn)
**ИНН:** {{ $data->counterparty_inn }}<br>
@endif
@if($data->counterparty_kpp)
**КПП:** {{ $data->counterparty_kpp }}<br>
@endif
@if($data->counterparty_ogrn)
**ОГРН:** {{ $data->counterparty_ogrn }}
@endif
</x-mail::panel>
@endif

<x-mail::button :url="'mailto:' . $data->email">
Ответить {{ $data->email }}
</x-mail::button>

С уважением,<br>
{{ config('app.name') }}
</x-mail::message>
