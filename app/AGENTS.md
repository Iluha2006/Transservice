<laravel-boost-guidelines>
=== project context ===

# Project Overview

Интернет-гипермаркет автозапчастей **«ТРАНССЕРВИС»** — оптовая B2B-платформа для коммерческого транспорта.
Дизайн-система описана в `DESIGN.md` — сверяться с ней перед изменениями UI.

## Local Development

Проект запускается через Docker:

```bash
docker compose -f docker-compose.local.yml up -d
```

После запуска сайт доступен по адресу из `.env`: **`https://transservice.local`** (Traefik + mkcert, порт 8000 не
экспортирован наружу). Vite HMR запускается автоматически в контейнере `node` (порт 5173).

### Сервисы

| Сервис      | Dockerfile                     | Команда                                |
|-------------|--------------------------------|----------------------------------------|
| `app`       | `docker/Dockerfile_php_local`  | Octane (FrankenPHP)                    |
| `node`      | `docker/Dockerfile_node_local` | `npm i && npm run dev` (автостарт HMR) |
| `horizon`   | `docker/Dockerfile_php_local`  | `docker-horizon-entrypoint.sh`         |
| `scheduler` | `docker/Dockerfile_php_local`  | `docker-scheduler-entrypoint.sh`       |

### Команды

```bash
# Artisan (внутри app-контейнера)
docker compose -f docker-compose.local.yml exec app php /var/www/html/artisan <command>

# npm (внутри node-контейнера)
docker compose -f docker-compose.local.yml exec node npm run build
docker compose -f docker-compose.local.yml exec node npm install <package>

# Посмотреть логи
docker compose -f docker-compose.local.yml logs app --tail 20
docker compose -f docker-compose.local.yml logs node --tail 20
```

**Важно:** `npm run dev` не нужно запускать вручную — он стартует автоматически через entrypoint контейнера `node`. Если
нужно пересобрать фронтенд, используйте `exec node npm run build`.

### Алиасы

- `./vendor/bin/sail` тоже работает как альтернатива (обёртка над docker-compose).

### После git pull / смены ветки

```bash
docker compose -f docker-compose.local.yml exec app php /var/www/html/artisan migrate
```

### Быстрая сборка (без Docker)

Основная директория приложения — `/app`. `npm run build` можно запускать локально.

### Ошибка `Unable to locate file in Vite manifest`

Если возникает ошибка вида:

```
Unable to locate file in Vite manifest: resources/js/pages/Products/Index.tsx
```

Причина — `@vite` в `resources/views/app.blade.php` содержит динамический параметр
`"resources/js/pages/{$page['component']}.tsx"`. Inertia сам подгружает страницы через `import.meta.glob` в
`app.tsx` — page-файлы не являются точками входа с точки зрения `@vite`.
В `@vite` должны быть указаны только главные точки входа: `resources/css/app.css` и `resources/js/app.tsx`.

**Важно:** При этом page-файлы **нужно** указывать в `input` массиве `vite.config.ts`, чтобы Vite явно
включал их в сборку. Динамический `import.meta.glob` может не гарантировать включения файлов в некоторых
окружениях (например, production-сборка в Docker).

## Architecture & Coding Standards

- Все решения и код должны быть **best-practices** и **production-ready**.
- Придерживаться принципов **SOLID**, **KISS**, **DRY**.
- Использовать **CQRS** с разделением на Command (запись) и Query (чтение).
- Repository-слой для доступа к данным (не использовать Eloquent напрямую в сервисах/контроллерах).
- Data Transfer Objects создавать через **spatie/laravel-data** — все входные/выходные данные должны быть
  типизированными Data-классами.

## Бизнес-процесс: Регистрация → Контрагент 1С → Активация → Заказ

```
Регистрация → пользователь (Inactive, без пароля)
       ↓
Менеджер связывается, заключает договор
       ↓
Контрагент заносится в 1С
       ↓
1С → POST /api/commercejson/counterparties (с контактами email)
       ↓
UpsertCounterpartyHandler (переопределён в app/)
  ├─ upsert контрагента
  ├─ синхронизация контактов (удалить старые, создать новые из DTO)
  └─ поиск пользователя по email среди контактов типа Email
       → проставить user.counterparty_id
       → user.status = Active
       → отправить CounterpartyLinkedMail (signed URL на /password/setup)
       ↓
Пользователь устанавливает пароль → логинится → оформляет заказ
```

**Ключевые файлы:**

- `app/Handlers/Commands/Counterparty/UpsertCounterpartyHandler.php` — переопределяет пакетный
  UpsertCounterpartyCommandHandler
- `app/Mail/CounterpartyLinkedMail.php` — письмо об активации со ссылкой на установку пароля
- `app/Http/Controllers/PasswordSetupController.php` — установка пароля по signed URL (48ч)
- `resources/views/auth/set-password.blade.php` — форма установки пароля
- `resources/views/emails/counterparty-linked.blade.php` — шаблон письма

**Важно:** `OrderServiceProvider` должен быть зарегистрирован **после** `CommerceJsonServiceProvider` в
`bootstrap/providers.php`, чтобы Bus::map переопределение работало.

**PlaceOrderHandler больше не создаёт контрагентов** — заказ возможен только если у пользователя уже есть
`counterparty_id`. Если нет —
`RuntimeException('Заказ можно оформить только после активации аккаунта и привязки контрагента.')`.

## Установленный пакет — geekcodev/laravel-commercejson

Пакет для двустороннего обмена коммерческими данными между ERP (1С) и сайтом по стандарту CommerceJSON v1.0.8
(OpenAPI 3.1, spec.yaml). Namespace: `GeekCo\CommerceJson\`.

### Архитектура пакета

- **CQRS**: CommandBus (Laravel `Bus::map()`) для записи, QueryBus (самописный `QueryBusInterface`) для чтения
- **Controller** → **Command/Query** → **Handler** → **Repository** → **Eloquent Model**
- Репозитории инжектятся через конструктор, имена в camelCase (`$productRepository`, `$orderRepository`)
- Handler'ы не содержат HTTP-зависимостей, используют `DB::transaction()`
- 23 модели (UUID primary key, HasUuids, SoftDeletes), 53 DTO (Spatie Data v4, snake_case свойства), 12 репозиториев, 24
  миграции
- Новые DTO (Session 8): `LinkedDocumentData`, `ProductComponentData`, `RepresentativeData`, `WarehouseImportData`
- Новые репозитории (Session 8): `OfferPriceRepository`, `StockRepository`

### Доступные сущности

| Сущность       | Routes                                                 | Модель              |
|----------------|--------------------------------------------------------|---------------------|
| Classifier     | GET/POST `/catalog/classifier`                         | Category + property |
| Products       | GET/POST/GET{id}/DELETE `/catalog/products`            | Product + Variant   |
| Offers         | GET/POST `/offers`, GET `/offers/price-types`          | Offer + Stock       |
| Orders         | GET/POST `/orders`, POST `/orders/bulk`, PATCH/GET{id} | Order + OrderItem   |
| Counterparties | GET/POST `/counterparties`, GET{id}                    | Counterparty + etc  |
| Warehouses     | GET/POST `/warehouses`                                 | Warehouse           |

### Exchange (синхронизация)

- `ExchangeManager` → `ProductImporter`, `OrderImporter`, `ClassifierImporter`, `OrderExporter`
- Jobs: `ImportClassifierJob`, `ImportProductsJob`, `ImportOffersJob`, `ImportOrdersJob`, `ExportOrdersJob`,
  `SyncFullJob`, `SyncIncrementalJob`
- Console: `handshake`, `import:*`, `export:orders`, `sync`
- Artisan: `docker compose -f docker-compose.local.yml exec app php /var/www/html/artisan commercejson:sync`
- Events: `ProductsImported`, `OrderImported`, `SyncCompleted` и др. (11 событий)

### Соглашения из пакета

- Snake-case DTO, без `#[MapName(SnakeCaseMapper::class)]`
- UUIDv4 primary key
- Soft delete с `is_active=false` + `deleted_at`
- Валюта — только через `CurrencyEnum`, запрещены строки `'RUB'`/`'USD'`
- Ответ с ошибкой: `{error: {code, message, details?}}`
- Production-ready: без хардкода и заглушек, значения из конфига, типизация через enum
- Query-параметр пагинации — `limit` (не `per_page`). Формат ответа:
  `{entity: [...], pagination: {page, limit, total, has_next}}`
- Rate limiting через `throttle` middleware на всех auth-роутах (конфиг `rate_limit`/`rate_limit_decay`)
- Идемпотентность на POST/PATCH/DELETE через `IdempotencyMiddleware` (X-Idempotency-Key + cache, TTL из конфига)

## Filament v5 — подводные камни и соглашения

### Repeater для JSON-колонок с cast to array

Repeater отдаёт массив, модель сохраняет как JSON, Eloquent кастует обратно в массив при чтении.
**Важно:** в `formatStateUsing` не типизировать `$state` как `?array` — до применения каста значение может быть
JSON-строкой. Использовать `mixed $state` с `is_array()`.

### `getStateUsing` vs `formatStateUsing` в Infolist

Для сложных вычисляемых состояний (HTML из аттрибута/отношения) предпочитать `getStateUsing` — он полностью замещает
состояние. Коллбэк принимает `$record` — **не указывать type-hint**, иначе PHP резолвит неймспейс относительно
директории файла (напр. `Schemas\TransportCompany` вместо `Models\TransportCompany`).

### FileUpload: automaticallyResizeImagesToWidth/Height

Ожидают `Closure|string|null`, не int. Передавать строку: `->automaticallyResizeImagesToWidth('200')`.
Deprecated-алиасы `imageResizeTargetWidth/Height` не использовать.

### ImageColumn с кастомным диском

`ImageColumn::make('logo')->disk('public')` автоматически резолвит URL через `Storage::disk('public')->url()`. Не
хардкодить `/upload/` — использовать `Storage::url()`.

### Диск public для файлов

`config/filesystems.php`: диск `public` → `public_path('upload')`. Файлы доступны по `/upload/...`. При подключении CDN
достаточно сменить диск без правок кода.

### Octane + Spatie PermissionRegistrar

При добавлении новых permissions через seeder необходим **рестарт контейнера** (`docker compose restart app`), reload не
сбрасывает кеш PermissionRegistrar'а в памяти Octane.

=== security rules ===

# OWASP Top 10 — Практические правила безопасности

## A01: Broken Access Control

- Проверять права доступа в каждом контроллере/сервисе через Gate или Policy. Никогда не полагаться только на скрытие
  UI-элементов.
- IDOR-защита: при запросе ресурса по `{id}` всегда проверять `$user->can('view', $resource)` или
  `$request->user()->id === $resource->user_id`.
- API: использовать `spatie/laravel-permission` или кастомные middleware для разграничения ролей.

## A02: Cryptographic Failures

- Пароли: только `Hash::make()` / `bcrypt()`, никогда `md5()`, `sha1()`, собственные алгоритмы.
- Все HTTPS (уже настроено через Traefik). `config('app.force_https')` должен быть `true` в production.
- API-ключи и секреты: хранить в `.env`, никогда в коде. Использовать `config('services.*')` для доступа.
- Использовать `\Illuminate\Support\Str::random(64)` для генерации токенов, а не `uniqid()` или `mt_rand()`.

## A03: Injection

- **SQL Injection**: всегда использовать Eloquent/Query Builder с PDO-параметрами. Никогда — `DB::raw()` с данными от
  пользователя. Если `DB::raw()` неизбежен — оборачивать через `bind()`.
- **XSS**: React/Inertia экранирует данные по умолчанию через JSX. Не использовать `dangerouslySetInnerHTML`. Если нужно
  вывести HTML — использовать `DOMPurify` (установить и проверять).
- **Command Injection**: `exec()`, `shell_exec()`, `system()`, `passthru()` запрещены без `escapeshellarg()`/
  `escapeshellcmd()`. Предпочитать `Process` из Symfony.
- **NoSQL Injection**: при использовании MongoDB — валидировать типы полей, экранировать regex-символы.

## A04: Insecure Design

- Rate limiting на всех публичных endpoint'ах (`Route::middleware('throttle:60,1')`, `RateLimiter::for()`).
- Валидация входных данных через Form Request или Spatie DTO. Никогда не доверять `$request->all()`.
- CQRS: Команды и Query разделены — в Query никогда не делать write-операций.
- Idempotency: POST endpoint'ы обрабатывать через idempotency-key (UUID запроса) для защиты от дублей.

## A05: Security Misconfiguration

- `APP_DEBUG=false` в production. Проверено в `.env.production`.
- CORS: настроен только для нужных origin'ов через `config/cors.php`.
- HTTP Headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Strict-Transport-Security`,
  `X-XSS-Protection` — настроены через middleware.
- Отключить регистрацию (Fortify) если B2B-платформа: только приглашения администратором.

## A06: Vulnerable and Outdated Components

- Регулярно запускать `composer audit` и `npm audit`.
- Обновления: `composer update` с проверкой `composer outdated`.
- После обновления пакета — проверять changelog на breaking changes и security fixes.

## A07: Identification and Authentication Failures

- Fortify: `'login' => ['username' => 'email']`. Логин только по email + пароль.
- Блокировка аккаунта после N неудачных попыток (через Fortify или кастомный `LoginResponse`).
- Session timeout: `config('session.lifetime')` = 120 минут. Привилегированные действия требуют повторной
  аутентификации.
- Уведомление при входе с нового устройства (email/telegram).
- Пароль: минимум 12 символов, регулярное выражение на сложность, плюс `password` в `compromised()` (HaveIBeenPwned).
- 2FA: реализовать через Laravel Fortify (TwoFactorAuthenticatable).

## A08: Software and Data Integrity Failures

- Подписанные compose-образы: проверять digest в docker-compose.
- CSP (Content Security Policy) хеши: генерировать через middleware, не инлайнить скрипты без nonce.
- S3/CDN: проверять checksum файлов при загрузке, не доверять Content-Type из заголовка запроса.

## A09: Security Logging and Monitoring Failures

- Все значимые события логировать: логины, импорты, экспорты, блокировки, ошибки 403/404/500.
- Использовать `Log::channel('security')` для security-событий.
- Horizon: мониторинг очередей через дашборд.
- Мониторинг: Sentry или аналог для ошибок 500, алерты на email/slack при аномалиях.

## A10: Server-Side Request Forgery (SSRF)

- Если приложение делает HTTP-запросы к внешним сервисам — валидировать URL (allowlist доменов).
- Запрещено передавать пользовательский ввод в URL внешних запросов без строгой валидации (regex/пул разрешённых).
- Использовать `guzzlehttp/guzzle` с таймаутами: `timeout => 5, connect_timeout => 3`.
- При запросах к внутренним сервисам — изолировать через сетевые политики Docker.

## General PHP/Laravel Security

- Массовое присвоение: `$fillable` или `$guarded` в моделях обязательны.
- Serialization: не использовать `unserialize()` с внешними данными.
- File uploads: валидировать MIME через `mimes:pdf,doc,docx,jpg,png`, max размер через `max:10240`.
- Environment: никогда не выводить `$_ENV`, `$_SERVER`, `config()` в debug-ответах.
- UUID: валидация UUIDv4 через `Str::isUuid()` или `Ramsey\Uuid\Uuid::isValid()`.
- Octane: не использовать `singleton` с изменяемым состоянием — только `scoped`.

# Laravel Boost Guidelines

The Laravel Boost guidelines are specifically curated by Laravel maintainers for this application. These guidelines
should be followed closely to ensure the best experience when building Laravel applications.

## Foundational Context

This application is a Laravel application and its main Laravel ecosystems package & versions are below. You are an
expert with them all. Ensure you abide by these specific packages & versions.

- php - 8.4
- filament/filament (FILAMENT) - v5
- inertiajs/inertia-laravel (INERTIA_LARAVEL) - v3
- laravel/fortify (FORTIFY) - v1
- laravel/framework (LARAVEL) - v13
- laravel/horizon (HORIZON) - v5
- laravel/octane (OCTANE) - v2
- laravel/prompts (PROMPTS) - v0
- laravel/sanctum (SANCTUM) - v4
- laravel/wayfinder (WAYFINDER) - v0
- livewire/livewire (LIVEWIRE) - v4
- laravel/boost (BOOST) - v2
- laravel/mcp (MCP) - v0
- laravel/pail (PAIL) - v1
- laravel/pint (PINT) - v1
- laravel/sail (SAIL) - v1
- pestphp/pest (PEST) - v4
- phpunit/phpunit (PHPUNIT) - v12
- @inertiajs/react (INERTIA_REACT) - v3
- react (REACT) - v19
- tailwindcss (TAILWINDCSS) - v4
- @laravel/vite-plugin-wayfinder (WAYFINDER_VITE) - v0
- eslint (ESLINT) - v9
- prettier (PRETTIER) - v3

## Skills Activation

This project has domain-specific skills available in `**/skills/**`. You MUST activate the relevant skill whenever you
work in that domain—don't wait until you're stuck.

## Conventions

- You must follow all existing code conventions used in this application. When creating or editing a file, check sibling
  files for the correct structure, approach, and naming.
- Use descriptive names for variables and methods. For example, `isRegisteredForDiscounts`, not `discount()`.
- Check for existing components to reuse before writing a new one.

## Verification Scripts

- Do not create verification scripts or tinker when tests cover that functionality and prove they work. Unit and feature
  tests are more important.

## Application Structure & Architecture

- Stick to existing directory structure; don't create new base folders without approval.
- Do not change the application's dependencies without approval.

## Frontend Bundling

- If the user doesn't see a frontend change reflected in the UI, it could mean they need to run `npm run build`,
  `npm run dev`, or `composer run dev`. Ask them.

## Frontend Validation (ESLint + Markuplint + TypeScript)

После любых изменений в `resources/js/` необходимо запускать полную проверку:

```bash
npm run lint:all    # ESLint + markuplint
npm run types:check # tsc --noEmit
```

Обе команды должны проходить без ошибок перед коммитом. Если ошибки есть — исправить их.

## Documentation Files

- You must only create documentation files if explicitly requested by the user.

## Replies

- Be concise in your explanations - focus on what's important rather than explaining obvious details.

=== boost rules ===

# Laravel Boost

## Tools

- Laravel Boost is an MCP server with tools designed specifically for this application. Prefer Boost tools over manual
  alternatives like shell commands or file reads.
- Use `database-query` to run read-only queries against the database instead of writing raw SQL in tinker.
- Use `database-schema` to inspect table structure before writing migrations or models.
- Use `get-absolute-url` to resolve the correct scheme, domain, and port for project URLs. Always use this before
  sharing a URL with the user.
- Use `browser-logs` to read browser logs, errors, and exceptions. Only recent logs are useful, ignore old entries.

## Searching Documentation (IMPORTANT)

- Always use `search-docs` before making code changes. Do not skip this step. It returns version-specific docs based on
  installed packages automatically.
- Pass a `packages` array to scope results when you know which packages are relevant.
- Use multiple broad, topic-based queries: `['rate limiting', 'routing rate limiting', 'routing']`. Expect the most
  relevant results first.
- Do not add package names to queries because package info is already shared. Use `test resource table`, not
  `filament 4 test resource table`.

### Search Syntax

1. Use words for auto-stemmed AND logic: `rate limit` matches both "rate" AND "limit".
2. Use `"quoted phrases"` for exact position matching: `"infinite scroll"` requires adjacent words in order.
3. Combine words and phrases for mixed queries: `middleware "rate limit"`.
4. Use multiple queries for OR logic: `queries=["authentication", "middleware"]`.

## Artisan

- Run Artisan commands directly via the command line (e.g., `php artisan route:list`). Use `php artisan list` to
  discover available commands and `php artisan [command] --help` to check parameters.
- Inspect routes with `php artisan route:list`. Filter with: `--method=GET`, `--name=users`, `--path=api`,
  `--except-vendor`, `--only-vendor`.
- Read configuration values using dot notation: `php artisan config:show app.name`,
  `php artisan config:show database.default`. Or read config files directly from the `config/` directory.

## Tinker

- Execute PHP in app context for debugging and testing code. Do not create models without user approval, prefer tests
  with factories instead. Prefer existing Artisan commands over custom tinker code.
- Always use single quotes to prevent shell expansion: `php artisan tinker --execute 'Your::code();'`
    - Double quotes for PHP strings inside: `php artisan tinker --execute 'User::where("active", true)->count();'`

=== php rules ===

# PHP

- Always use curly braces for control structures, even for single-line bodies.
- Use PHP 8 constructor property promotion: `public function __construct(public GitHub $github) { }`. Do not leave empty
  zero-parameter `__construct()` methods unless the constructor is private.
- Use explicit return type declarations and type hints for all method parameters:
  `function isAccessible(User $user, ?string $path = null): bool`
- Use TitleCase for Enum keys: `FavoritePerson`, `BestLake`, `Monthly`.
- Prefer PHPDoc blocks over inline comments. Only add inline comments for exceptionally complex logic.
- Use array shape type definitions in PHPDoc blocks.

=== deployments rules ===

# Deployment

- Laravel can be deployed using [Laravel Cloud](https://cloud.laravel.com/), which is the fastest way to deploy and
  scale production Laravel applications.

=== tests rules ===

# Test Enforcement

- Every change must be programmatically tested. Write a new test or update an existing test, then run the affected tests
  to make sure they pass.
- **ВАЖНО:** Тесты запускать только через `docker compose -f docker-compose.local.yml exec app composer test` (а не
  напрямую через `artisan test`), чтобы избежать очистки данных в БД. `composer test` предварительно выполняет
  `config:clear` и `lint:check`, что гарантирует корректное окружение.

=== inertia-laravel/core rules ===

# Inertia

- Inertia creates fully client-side rendered SPAs without modern SPA complexity, leveraging existing server-side
  patterns.
- Components live in `resources/js/pages` (unless specified in `vite.config.js`). Use `Inertia::render()` for
  server-side routing instead of Blade views.
- ALWAYS use `search-docs` tool for version-specific Inertia documentation and updated code examples.
- IMPORTANT: Activate `inertia-react-development` when working with Inertia client-side patterns.

# Inertia v3

- Use all Inertia features from v1, v2, and v3. Check the documentation before making changes to ensure the correct
  approach.
- New v3 features: standalone HTTP requests (`useHttp` hook), optimistic updates with automatic rollback, layout props (
  `useLayoutProps` hook), instant visits, simplified SSR via `@inertiajs/vite` plugin, custom exception handling for
  error pages.
- Carried over from v2: deferred props, infinite scroll, merging props, polling, prefetching, once props, flash data.
- When using deferred props, add an empty state with a pulsing or animated skeleton.
- Axios has been removed. Use the built-in XHR client with interceptors, or install Axios separately if needed.
- `Inertia::lazy()` / `LazyProp` has been removed. Use `Inertia::optional()` instead.
- Prop types (`Inertia::optional()`, `Inertia::defer()`, `Inertia::merge()`) work inside nested arrays with dot-notation
  paths.
- SSR works automatically in Vite dev mode with `@inertiajs/vite` - no separate Node.js server needed during
  development.
- Event renames: `invalid` is now `httpException`, `exception` is now `networkError`.
- `router.cancel()` replaced by `router.cancelAll()`.
- The `future` configuration namespace has been removed - all v2 future options are now always enabled.

=== laravel/core rules ===

# Do Things the Laravel Way

- Use `php artisan make:` commands to create new files (i.e. migrations, controllers, models, etc.). You can list
  available Artisan commands using `php artisan list` and check their parameters with `php artisan [command] --help`.
- If you're creating a generic PHP class, use `php artisan make:class`.
- Pass `--no-interaction` to all Artisan commands to ensure they work without user input. You should also pass the
  correct `--options` to ensure correct behavior.

### Model Creation

- When creating new models, create useful factories and seeders for them too. Ask the user if they need any other
  things, using `php artisan make:model --help` to check the available options.

## APIs & Eloquent Resources

- For APIs, default to using Eloquent API Resources and API versioning unless existing API routes do not, then you
  should follow existing application convention.

## URL Generation

- When generating links to other pages, prefer named routes and the `route()` function.

## Testing

- When creating models for tests, use the factories for the models. Check if the factory has custom states that can be
  used before manually setting up the model.
- Faker: Use methods such as `$this->faker->word()` or `fake()->randomDigit()`. Follow existing conventions whether to
  use `$this->faker` or `fake()`.
- When creating tests, make use of `php artisan make:test [options] {name}` to create a feature test, and pass `--unit`
  to create a unit test. Most tests should be feature tests.

## Vite Error

- If you receive an "Illuminate\Foundation\ViteException: Unable to locate file in Vite manifest" error, you can run
  `npm run build` or ask the user to run `npm run dev` or `composer run dev`.

=== octane/core rules ===

# Laravel Octane

This application uses Laravel Octane, a long-running PHP server. The application bootstraps once and handles many
requests within the same process.

- Never store request-specific state in singletons or static properties, because it can leak across requests.
- Use `config('octane.server')` to detect the active driver (`swoole`, `roadrunner`, or `frankenphp`).
- Prefer scoped bindings (`$this->app->scoped()`) over singletons for per-request services.

When working on Octane-specific features (concurrency, shared tables, memory, driver configuration, testing), invoke
`octane-development` for detailed rules.

=== wayfinder/core rules ===

# Laravel Wayfinder

Use Wayfinder to generate TypeScript functions for Laravel routes. Import from `@/actions/` (controllers) or
`@/routes/` (named routes).

### Frontend routing

- Never use hardcoded URL strings (`href="/products"`, `router.visit('/cart')`) — always import and use `appRoutes`
  from `@/lib/app-routes` (e.g., `appRoutes.products.url()`, `appRoutes.cart.index.url()`).
- If a named route isn't yet in `appRoutes` (see `resources/js/lib/app-routes.ts`), add it first by importing the
  Wayfinder export from `@/routes/` or `@/actions/`.

=== livewire/core rules ===

# Livewire

- Livewire allow to build dynamic, reactive interfaces in PHP without writing JavaScript.
- You can use Alpine.js for client-side interactions instead of JavaScript frameworks.
- Keep state server-side so the UI reflects it. Validate and authorize in actions as you would in HTTP requests.

=== pint/core rules ===

# Laravel Pint Code Formatter

- If you have modified any PHP files, you must run `vendor/bin/pint --dirty --format agent` before finalizing changes to
  ensure your code matches the project's expected style.
- Do not run `vendor/bin/pint --test --format agent`, simply run `vendor/bin/pint --format agent` to fix any formatting
  issues.

=== pest/core rules ===

## Pest

- This project uses Pest for testing. Create tests: `php artisan make:test --pest {name}`.
- The `{name}` argument should not include the test suite directory. Use `php artisan make:test --pest SomeFeatureTest`
  instead of `php artisan make:test --pest Feature/SomeFeatureTest`.
- Run tests: `php artisan test --compact` or filter: `php artisan test --compact --filter=testName`.
- Do NOT delete tests without approval.

=== inertia-react/core rules ===

# Inertia + React

- IMPORTANT: Activate `inertia-react-development` when working with Inertia React client-side patterns.

## Frontend Imports

- Always use `@/` path alias for all internal imports (e.g. `@/components/Cart/QuantityControl`, not
  `./QuantityControl`). Relative imports (`./`, `../`) are not allowed.

</laravel-boost-guidelines>
