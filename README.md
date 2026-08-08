# ТРАНССЕРВИС — B2B информационная система автозапчастей для коммерческого транспорта

Оптовая B2B-платформа для продажи автозапчастей для грузовых автомобилей, автобусов и другой коммерческой техники.

**Ключевые возможности:**
- Каталог автозапчастей с поиском и фильтрацией
- Двусторонний обмен данными с 1С по стандарту CommerceJSON (каталог, остатки, цены, заказы, контрагенты)
- B2B-регистрация с привязкой контрагента из 1С и активацией аккаунта менеджером
- Личный кабинет покупателя: корзина, оформление и история заказов
- Административная панель на Filament v5
- Ролевая модель доступа (RBAC) на основе `spatie/laravel-permission`

**Стек:** Laravel 13 + Octane (FrankenPHP) + React (Inertia v3) + Livewire v4 + Filament v5 + PostgreSQL + Docker

---

# Запуск и разработка

## Локальный запуск

### 1) Подготовка `.env`

Создайте файл `.env` в корне проекта на основе `.env.example` и заполните обязательные значения.

Для локального Xdebug убедитесь, что заданы:

```env
INSTALL_XDEBUG=true
XDEBUG_SESSION=PHPSTORM
PHP_IDE_CONFIG=serverName=xdebug
APP_HOST=<ваш_хост>.local
```

### 2) Установка зависимостей

```bash
docker compose -f docker-compose.local.yml run --rm app composer install
```

### 3) Генерация `APP_KEY`

```bash
docker compose -f docker-compose.local.yml run --rm app php /var/www/html/artisan key:generate --show
```

Скопируйте значение и вставьте его в `.env` в переменную `APP_KEY`.

### 4) Генерация frontend route/actions (wayfinder)

```bash
docker compose -f docker-compose.local.yml run --rm app php /var/www/html/artisan wayfinder:generate --with-form
```

### 5) Сборка и запуск контейнеров

```bash
docker compose -f docker-compose.local.yml up -d --build
```

### 6) Миграции и заполнение БД

```bash
docker compose -f docker-compose.local.yml exec app php /var/www/html/artisan migrate
docker compose -f docker-compose.local.yml exec app php /var/www/html/artisan db:seed
```

Если `db:seed` не выполняется, установите базовые роли и разрешения:

```bash
docker compose -f docker-compose.local.yml exec app php /var/www/html/artisan permissions:setup
```

---

## DEV окружение

```bash
docker compose -f docker-compose.dev.yml up -d --build
docker compose -f docker-compose.dev.yml exec dev-app php artisan migrate
docker compose -f docker-compose.dev.yml exec dev-app php artisan db:seed
```

## PROD окружение

```bash
docker compose -f docker-compose.prod.yml up -d --build
docker compose -f docker-compose.prod.yml exec prod-app php artisan migrate
docker compose -f docker-compose.prod.yml exec prod-app php artisan permissions:setup
docker compose -f docker-compose.prod.yml exec prod-app php artisan db:seed --seeder=SuperuserSeeder
```

---

## Xdebug в PhpStorm (локально)

### 1) Пересобрать контейнеры после изменений в `.env`

```bash
docker compose -f docker-compose.local.yml up -d --build
```

### 2) Настроить PhpStorm

В `Settings -> PHP -> Servers`:

- Host: `<ваш_хост>.local`
- Port: `443`
- Debugger: `xdebug`
- Включить `Use path mappings`
- Mapping: `/var/www/html` -> `<путь_к_проекту>/app`

В `Settings -> PHP -> Debug`:

- Debug port: `9003`
- Включить `Can accept external connections`
- Снять `Break at first line in PHP scripts`
- Добавить в `Skipped Paths`: `app/vendor/laravel/octane/bin`

### 3) Запуск отладки

- Включите в PhpStorm `Start Listening for PHP Debug Connections`.
- В браузере включите Xdebug Helper в режим `Debug`.
- Обновите страницу с брейкпоинтом.

### 4) Если брейкпоинты не срабатывают

- Проверьте, что PhpStorm действительно слушает подключения на `9003`.
- Посмотрите лог Xdebug в контейнере: `/tmp/xdebug.log`.
- После смены сетевых/IDE/Xdebug-параметров пересоберите контейнер `php`.

---
