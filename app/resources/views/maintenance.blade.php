<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Технические работы — {{ config('app.name') }}</title>
    <style>
        :root {
            --bg: #ffffff;
            --fg: #2C3E50;
            --card-bg: #ffffff;
            --text-muted: #6B7C93;
            --border: #D0D5DD;
            --brand: #1A4F7E;
        }

        @media (prefers-color-scheme: dark) {
            :root {
                --bg: #22252A;
                --fg: #f5f7f9;
                --card-bg: #2C3E50;
                --text-muted: #A0AAB5;
                --border: #343a44;
                --brand: #1A4F7E;
            }
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: 'Instrument Sans', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background-color: var(--bg);
            color: var(--fg);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            text-align: center;
            -webkit-font-smoothing: antialiased;
        }

        .container {
            max-width: 460px;
            padding: 2.5rem;
            background-color: var(--card-bg);
            border-radius: 0.75rem;
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
            border: 1px solid var(--border);
        }

        .logo {
            display: block;
            margin: 0 auto 1.5rem;
        }

        h1 {
            font-size: 1.5rem;
            font-weight: 600;
            margin-bottom: 0.75rem;
            color: var(--fg);
        }

        p {
            font-size: 0.875rem;
            line-height: 1.5;
            color: var(--text-muted);
        }
    </style>
</head>
<body>
    <div class="container">
        <svg class="logo" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="48" height="48" rx="8" fill="#1A4F7E"/>
            <path d="M16 32V16h6l4 8 4-8h6v16h-6V22l-4 8-4-8v10h-6Z" fill="white"/>
        </svg>
        <h1>Сайт закрыт на технические работы</h1>
        <p>Приносим извинения за временные неудобства. Пожалуйста, зайдите позже.</p>
    </div>
</body>
</html>
