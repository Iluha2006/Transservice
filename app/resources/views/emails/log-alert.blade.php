<x-mail::message>

<x-slot:preheader>
[{{ $levelName }}] {{ $appName }}: {{ $message }}
</x-slot:preheader>

# {{ $levelName }}: Ошибка приложения

Зафиксирована ошибка уровня **{{ $levelName }}** в приложении {{ $appName }}.

<x-mail.info-box
title="Информация об ошибке"
variant="highlight"
:items="array_filter([
        ['label' => 'Уровень',  'value' => $levelName],
        ['label' => 'Канал',    'value' => $channel],
        ['label' => 'Окружение','value' => $appEnv],
        ['label' => 'Время',    'value' => $datetime],
    ])"
/>

<x-mail::panel variant="default">
**💬 Сообщение об ошибке**

{{ $message }}
</x-mail::panel>

@if($exceptionClass || $exceptionFile)
<x-mail.divider/>

<x-mail.info-box
title="Exception"
variant="highlight"
:items="array_filter([
        $exceptionClass ? ['label' => 'Класс', 'value' => $exceptionClass] : null,
        $exceptionFile  ? ['label' => 'Файл',  'value' => $exceptionFile . ($exceptionLine ? ':' . $exceptionLine : '')] : null,
    ])"
/>
@endif

@if($requestUrl || $requestIp || $userId)
<x-mail.divider/>

<x-mail.info-box
title="Источник запроса"
:items="array_filter([
        $requestMethod && $requestUrl
            ? ['label' => 'URL', 'value' => '<a href=\'' . $requestUrl . '\' style=\'color: #b79357; text-decoration: none;\'>' . $requestMethod . ' ' . $requestUrl . '</a>']
            : null,
        $requestIp ? ['label' => 'IP',      'value' => $requestIp] : null,
        $userId    ? ['label' => 'User ID', 'value' => $userId]    : null,
    ])"
/>
@endif

@if($stackTrace)
<x-mail.divider/>

<x-mail::panel variant="default">
**🔍 Stack Trace**

```
{{ $stackTrace }}
```
</x-mail::panel>
@endif

@if($requestUrl)
<x-mail::button :url="$requestUrl" color="primary">
Открыть страницу
</x-mail::button>
@endif

<x-mail::button :url="$appUrl" color="primary">
Открыть приложение
</x-mail::button>

<x-slot:subcopy>
Это автоматическое уведомление об ошибке в {{ $appName }} ({{ $appEnv }}). Повторные одинаковые ошибки не дублируются в
течение 15 минут.
</x-slot:subcopy>

</x-mail::message>
