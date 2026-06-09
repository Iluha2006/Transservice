<x-mail::message>

<x-slot:preheader>
Новая заявка на регистрацию от {{ $user->name }}
</x-slot:preheader>

# Новая заявка на регистрацию

Поступила новая заявка на регистрацию.

<x-mail::panel>
**Имя:** {{ $user->name }}

**Фамилия:** {{ $user->lastname ?? '—' }}

**Отчество:** {{ $user->patronymic ?? '—' }}

**Телефон:** {{ $user->phone }}

**Email:** {{ $user->email }}
</x-mail::panel>

<x-mail::button :url="route('filament.admin.resources.users.edit', $user)">
Просмотреть заявку
</x-mail::button>

С уважением,<br>
{{ config('app.name') }}
</x-mail::message>
