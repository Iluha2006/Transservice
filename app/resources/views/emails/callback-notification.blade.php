<x-mail::message>

<x-slot:preheader>
Новая заявка на обратный звонок от {{ $name }}
</x-slot:preheader>

# Заявка на обратный звонок

Поступила новая заявка на обратный звонок.

<x-mail::panel>
**Имя:** {{ $name }}

**Телефон:** {{ $phone }}
@if($comment)

**Комментарий:** {{ $comment }}
@endif
</x-mail::panel>

<x-mail::button :url="'tel:' . $phone">
Позвонить {{ $phone }}
</x-mail::button>

С уважением,<br>
{{ config('app.name') }}
</x-mail::message>
