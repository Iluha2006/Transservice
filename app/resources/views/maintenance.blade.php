<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Технические работы — {{ config('app.name') }}</title>
    <style>
        :root {
            --ts-color-brand-blue: #1A4F7E;
            --ts-color-brand-blue-hover: #15406A;
            --ts-color-brand-red: #E31E24;
            --ts-color-brand-red-hover: #B71C1C;
            --ts-color-text-primary: #2C3E50;
            --ts-color-text-secondary: #6B7C93;
            --ts-color-bg-white: #FFFFFF;
            --ts-color-bg-gray: #F5F7F9;
            --ts-color-bg-footer: #22252A;
            --ts-color-border-input: #D0D5DD;
            --ts-font-sans: 'Instrument Sans', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            --ts-space-4: 1rem;
            --ts-space-5: 1.25rem;
            --ts-space-6: 1.5rem;
            --ts-space-8: 2rem;
            --ts-space-10: 2.5rem;
            --ts-space-12: 3rem;
            --ts-font-size-xs: 0.75rem;
            --ts-font-size-sm: 0.875rem;
            --ts-font-size-base: 1rem;
            --ts-font-size-xl: 1.25rem;
            --ts-font-size-2xl: 1.5rem;
            --ts-font-weight-medium: 500;
            --ts-font-weight-semibold: 600;
            --ts-radius-md: 0.5rem;
            --ts-radius-lg: 0.75rem;
            --ts-shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
        }

        @media (prefers-color-scheme: dark) {
            :root {
                --ts-color-bg-white: #22252A;
                --ts-color-text-primary: #F5F7F9;
                --ts-color-text-secondary: #A0AAB5;
                --ts-color-bg-gray: #2C3E50;
                --ts-color-border-input: #343A44;
            }
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: var(--ts-font-sans);
            background-color: var(--ts-color-bg-gray);
            color: var(--ts-color-text-primary);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            text-align: center;
            -webkit-font-smoothing: antialiased;
            padding: var(--ts-space-4);
        }

        .card {
            max-width: 480px;
            width: 100%;
            padding: var(--ts-space-12);
            background-color: var(--ts-color-bg-white);
            border-radius: var(--ts-radius-lg);
            box-shadow: var(--ts-shadow-md);
            border: 1px solid var(--ts-color-border-input);
            transition: background-color 250ms ease, border-color 250ms ease;
        }

        .logo {
            display: block;
            margin: 0 auto var(--ts-space-8);
            width: 248px;
            height: 45px;
        }

        .logo path { transition: fill 250ms ease; }

        h1 {
            font-size: var(--ts-font-size-2xl);
            font-weight: var(--ts-font-weight-semibold);
            margin-bottom: var(--ts-space-4);
            color: var(--ts-color-brand-blue);
        }

        p {
            font-size: var(--ts-font-size-sm);
            line-height: 1.5;
            color: var(--ts-color-text-secondary);
            margin-bottom: var(--ts-space-6);
        }

        .divider {
            width: 3rem;
            height: 2px;
            background-color: var(--ts-color-brand-red);
            margin: var(--ts-space-6) auto;
            border: 0;
        }

        .status {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1rem;
            background-color: var(--ts-color-bg-gray);
            border-radius: var(--ts-radius-md);
            font-size: var(--ts-font-size-xs);
            font-weight: var(--ts-font-weight-medium);
            color: var(--ts-color-text-secondary);
            transition: background-color 250ms ease;
        }

        .status-dot {
            width: 8px;
            height: 8px;
            border-radius: 9999px;
            background-color: var(--ts-color-brand-red);
            animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.4; }
        }

        @media (prefers-reduced-motion: reduce) {
            .status-dot { animation: none; }
        }
    </style>
</head>
<body>
    <div class="card" role="main">
        <svg class="logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 90" fill="none" aria-label="{{ config('app.name') }}">
            <g transform="translate(0,90) scale(0.1,-0.1)">
                <path d="M335 889 c-53 -12 -95 -30 -95 -38 0 -4 11 -18 24 -30 22 -21 28 -22 61 -11 19 6 65 12 102 11 80 0 170 -38 227 -96 36 -35 96 -144 96 -173 0 -9 8 -8 33 4 17 9 33 18 35 19 9 8 -46 123 -78 164 -93 118 -270 183 -405 150z" fill="#E31E24"/>
                <path d="M158 806 c-77 -59 -138 -171 -152 -281 -14 -106 37 -245 120 -329 51 -51 146 -103 208 -113 33 -5 36 -4 36 18 0 36 -10 46 -75 70 -81 30 -163 112 -193 192 -49 129 -20 261 78 359 56 55 57 57 44 87 -7 17 -15 31 -17 31 -2 0 -24 -16 -49 -34z" fill="#E31E24"/>
                <path d="M246 795 c66 -158 119 -403 130 -598 l7 -122 38 82 c60 131 142 236 249 322 25 20 48 40 50 44 3 4 -28 19 -68 33 -146 49 -261 119 -365 221 l-58 57 17 -39z" fill="#1A4F7E"/>
                <path d="M946 568 c-2 -7 -9 -32 -14 -55 l-10 -43 59 0 59 0 0 -195 0 -195 55 0 55 0 2 193 3 192 58 3 c31 2 57 5 57 7 0 2 -5 27 -11 55 l-11 50 -149 0 c-111 0 -151 -3 -153 -12z" fill="#1A4F7E"/>
                <path d="M1301 543 c-21 -73 -21 -73 73 -73 47 0 96 -4 110 -10 40 -15 35 -55 -14 -102 -23 -21 -45 -38 -50 -38 -6 0 -10 29 -10 66 l0 65 -52 -3 -53 -3 -3 -182 -2 -183 55 0 55 0 0 55 c0 54 1 55 41 76 58 29 129 97 150 144 26 57 24 124 -4 166 -28 42 -78 57 -199 58 l-87 1 -10 -37z" fill="#1A4F7E"/>
                <path d="M1858 570 c-94 -12 -152 -60 -200 -166 -32 -71 -31 -223 2 -309 34 -89 36 -90 84 -53 22 18 42 33 44 33 1 1 -6 22 -17 46 -11 24 -21 60 -23 79 l-3 35 63 3 62 3 0 -81 0 -80 55 0 55 0 0 185 0 185 -55 0 -55 0 0 -50 0 -50 -55 0 c-30 0 -55 3 -55 8 0 16 41 72 64 87 14 10 56 19 101 22 l76 6 -7 31 c-18 82 -16 81 -136 66z" fill="#1A4F7E"/>
                <path d="M2067 573 c-9 -8 -9 -510 -1 -540 8 -30 13 -29 64 10 l42 32 -1 118 -2 117 60 0 61 0 0 -115 0 -115 55 0 55 0 0 251 0 250 -52 -3 -53 -3 -3 -77 -3 -78 -59 0 -60 0 0 80 0 80 -48 0 c-27 0 -52 -3 -55 -7z" fill="#1A4F7E"/>
                <path d="M2583 568 c-54 -12 -99 -56 -114 -111 -15 -57 -6 -162 18 -218 41 -91 129 -159 207 -159 31 0 34 3 40 38 4 20 9 44 12 53 3 13 -5 18 -35 22 -82 11 -135 79 -136 174 0 73 23 95 105 101 l62 5 -7 36 c-12 61 -21 71 -68 70 -23 -1 -61 -5 -84 -11z" fill="#1A4F7E"/>
                <path d="M2940 569 c-122 -23 -165 -186 -91 -345 39 -83 123 -144 199 -144 26 0 30 4 36 39 3 22 9 46 12 55 5 12 0 16 -22 16 -16 0 -47 10 -68 23 -51 29 -80 85 -80 154 0 73 22 95 104 101 l60 4 -6 37 c-14 75 -31 82 -144 60z" fill="#E31E24"/>
                <path d="M3147 573 c-4 -3 -7 -116 -7 -250 l0 -244 137 3 138 3 11 53 12 52 -94 0 -94 0 0 45 0 44 67 3 c73 3 66 -3 87 81 l6 27 -80 0 -81 0 3 38 3 37 83 3 c47 2 82 7 82 13 0 6 -5 30 -11 55 l-11 44 -123 0 c-67 0 -125 -3 -128 -7z" fill="#E31E24"/>
                <path d="M3481 543 c-21 -73 -21 -73 73 -73 106 0 136 -10 136 -46 0 -27 -66 -104 -89 -104 -7 0 -11 24 -11 66 l0 65 -52 -3 -53 -3 -3 -182 -2 -183 55 0 55 0 0 55 c0 54 1 55 41 76 58 29 129 97 150 144 26 57 24 124 -4 166 -28 42 -78 57 -199 58 l-87 1 -10 -37z" fill="#E31E24"/>
                <path d="M3850 539 c-6 -24 -13 -50 -15 -56 -3 -10 20 -13 94 -13 55 0 106 -3 115 -6 27 -10 18 -36 -26 -82 -41 -41 -42 -44 -23 -54 42 -24 86 -80 83 -107 -3 -24 -7 -26 -60 -29 l-58 -3 0 131 0 131 -52 -3 -53 -3 -3 -182 -2 -183 130 0 c134 0 155 5 198 43 18 16 22 31 22 74 0 59 -9 84 -46 124 l-24 25 24 33 c32 44 40 83 26 126 -18 55 -54 68 -197 73 l-122 4 -11 -43z" fill="#E31E24"/>
                <path d="M4270 331 l0 -251 55 0 55 0 0 75 0 74 58 82 57 82 3 -157 3 -156 54 0 55 0 -2 248 -3 247 -47 3 -47 3 -65 -86 -65 -87 -3 84 -3 83 -52 3 -53 3 0 -250z" fill="#E31E24"/>
                <path d="M4798 571 c-86 -18 -127 -80 -128 -193 0 -155 109 -298 228 -298 28 0 32 4 42 43 6 23 13 47 15 53 2 7 -13 14 -37 17 -23 3 -53 14 -67 24 -35 26 -71 99 -71 145 0 78 36 108 127 108 42 0 43 1 37 28 -21 81 -17 77 -65 79 -24 0 -60 -2 -81 -6z" fill="#E31E24"/>
                <path d="M775 523 c-63 -33 -166 -119 -216 -180 -49 -61 -121 -192 -134 -246 l-7 -27 127 0 c117 0 127 1 120 18 -4 9 -12 34 -17 55 -21 77 26 211 117 335 25 34 45 62 43 62 -2 -1 -16 -8 -33 -17z" fill="#E31E24"/>
            </g>
        </svg>

        <h1>Технические работы</h1>
        <p>Приносим извинения за временные неудобства. Мы проводим плановое обслуживание сайта. Пожалуйста, зайдите позже.</p>

        <hr class="divider" role="presentation">

        <div class="status">
            <span class="status-dot" aria-hidden="true"></span>
            <span>Ведутся технические работы</span>
        </div>
    </div>
</body>
</html>
