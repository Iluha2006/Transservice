<?php

use App\Logging\AlertEmailHandler;
use Monolog\Handler\NullHandler;
use Monolog\Handler\StreamHandler;
use Monolog\Handler\SyslogUdpHandler;
use Monolog\Level;
use Monolog\Processor\PsrLogMessageProcessor;

return [

    /*
    |--------------------------------------------------------------------------
    | Default Log Channel
    |--------------------------------------------------------------------------
    |
    | This option defines the default log channel that is utilized to write
    | messages to your logs. The value provided here should match one of
    | the channels present in the list of "channels" configured below.
    |
    */

    'default' => env('LOG_CHANNEL', 'stack'),

    /*
    |--------------------------------------------------------------------------
    | Alert Email
    |--------------------------------------------------------------------------
    |
    | Email для получения ERROR / CRITICAL уведомлений.
    | Задаётся через LOG_ALERT_EMAIL в .env.
    | Может быть строкой или массивом: LOG_ALERT_EMAIL=a@b.com,c@d.com
    |
    */

    'alert_email' => env('LOG_ALERT_EMAIL'),

    /*
    |--------------------------------------------------------------------------
    | Deprecations Log Channel
    |--------------------------------------------------------------------------
    |
    | This option controls the log channel that should be used to log warnings
    | regarding deprecated PHP and library features. This allows you to get
    | your application ready for upcoming major versions of dependencies.
    |
    */

    'deprecations' => [
        'channel' => env('LOG_DEPRECATIONS_CHANNEL', 'deprecations'),
        'trace' => env('LOG_DEPRECATIONS_TRACE', false),
    ],

    /*
    |--------------------------------------------------------------------------
    | Log Channels
    |--------------------------------------------------------------------------
    |
    | Here you may configure the log channels for your application. Laravel
    | utilizes the Monolog PHP logging library, which includes a variety
    | of powerful log handlers and formatters that you're free to use.
    |
    | Available drivers: "single", "daily", "slack", "syslog",
    |                    "errorlog", "monolog", "custom", "stack"
    |
    */

    'channels' => [

        /*
        |----------------------------------------------------------------------
        | Stack
        |----------------------------------------------------------------------
        | Production .env:  LOG_STACK=daily,alert
        | Dev .env:         LOG_STACK=daily
        | Local .env:       LOG_STACK=daily
        */

        'stack' => [
            'driver' => 'stack',
            'channels' => explode(',', (string) env('LOG_STACK', 'daily')),
            'ignore_exceptions' => false,
        ],

        'single' => [
            'driver' => 'single',
            'path' => storage_path('logs/laravel.log'),
            'level' => env('LOG_LEVEL', 'debug'),
            'replace_placeholders' => true,
            'permission' => 0664,
        ],

        'daily' => [
            'driver' => 'daily',
            'path' => storage_path('logs/laravel.log'),
            'level' => env('LOG_LEVEL', 'debug'),
            'days' => env('LOG_DAILY_DAYS', 14),
            'replace_placeholders' => true,
            'permission' => 0664,
        ],

        /*
        |----------------------------------------------------------------------
        | Deprecation warnings
        |----------------------------------------------------------------------
        | Отдельный файл для deprecation warnings из Laravel и пакетов.
        | Не засоряет основной лог, легко фильтровать или игнорировать.
        | Отключить: LOG_DEPRECATIONS_CHANNEL=null в .env
        */

        'deprecations' => [
            'driver' => 'daily',
            'path' => storage_path('logs/deprecations.log'),
            'level' => 'warning',
            'days' => 7,
            'replace_placeholders' => true,
            'permission' => 0664,
        ],

        /*
        |----------------------------------------------------------------------
        | Email alert channel
        |----------------------------------------------------------------------
        | Добавить в LOG_STACK на production: LOG_STACK=daily,alert
        | Cooldown между одинаковыми алертами: LOG_ALERT_COOLDOWN=900 (сек)
        */

        'alert' => [
            'driver' => 'monolog',
            'level' => 'error',
            'handler' => AlertEmailHandler::class,
            'handler_with' => [
                'level' => Level::Error,
                'bubble' => true,
                'cooldown' => (int) env('LOG_ALERT_COOLDOWN', 900),
            ],
        ],

        'slack' => [
            'driver' => 'slack',
            'url' => env('LOG_SLACK_WEBHOOK_URL'),
            'username' => env('LOG_SLACK_USERNAME', env('APP_NAME', 'app')),
            'emoji' => env('LOG_SLACK_EMOJI', ':boom:'),
            'level' => env('LOG_LEVEL', 'critical'),
            'replace_placeholders' => true,
        ],

        'papertrail' => [
            'driver' => 'monolog',
            'level' => env('LOG_LEVEL', 'debug'),
            'handler' => env('LOG_PAPERTRAIL_HANDLER', SyslogUdpHandler::class),
            'handler_with' => [
                'host' => env('PAPERTRAIL_URL'),
                'port' => env('PAPERTRAIL_PORT'),
                'connectionString' => 'tls://'.env('PAPERTRAIL_URL').':'.env('PAPERTRAIL_PORT'),
            ],
            'processors' => [PsrLogMessageProcessor::class],
        ],

        'stderr' => [
            'driver' => 'monolog',
            'level' => env('LOG_LEVEL', 'debug'),
            'handler' => StreamHandler::class,
            'handler_with' => [
                'stream' => 'php://stderr',
            ],
            'formatter' => env('LOG_STDERR_FORMATTER'),
            'processors' => [PsrLogMessageProcessor::class],
        ],

        'syslog' => [
            'driver' => 'syslog',
            'level' => env('LOG_LEVEL', 'debug'),
            'facility' => env('LOG_SYSLOG_FACILITY', LOG_USER),
            'replace_placeholders' => true,
        ],

        'errorlog' => [
            'driver' => 'errorlog',
            'level' => env('LOG_LEVEL', 'debug'),
            'replace_placeholders' => true,
        ],

        'null' => [
            'driver' => 'monolog',
            'handler' => NullHandler::class,
        ],

        'emergency' => [
            'path' => storage_path('logs/laravel.log'),
        ],

        'commands' => [
            'driver' => 'daily',
            'path' => storage_path('logs/commands.log'),
            'level' => env('LOG_LEVEL', 'info'),
            'days' => 30,
            'replace_placeholders' => true,
            'permission' => 0664,
        ],

        'queries' => [
            'driver' => 'daily',
            'path' => storage_path('logs/queries.log'),
            'level' => env('LOG_LEVEL', 'debug'),
            'days' => 7,
            'replace_placeholders' => true,
            'permission' => 0664,
        ],

        'files' => [
            'driver' => 'daily',
            'path' => storage_path('logs/files.log'),
            'level' => 'info',
            'days' => 30,
            'replace_placeholders' => true,
            'permission' => 0664,
        ],

        'security' => [
            'driver' => 'daily',
            'path' => storage_path('logs/security.log'),
            'level' => 'warning',
            'days' => 90,
            'replace_placeholders' => true,
            'permission' => 0664,
        ],

        'form' => [
            'driver' => 'daily',
            'path' => storage_path('logs/form.log'),
            'level' => 'info',
            'days' => 90,
            'replace_placeholders' => true,
            'permission' => 0664,
        ],

        'api' => [
            'driver' => 'daily',
            'path' => storage_path('logs/api.log'),
            'level' => 'info',
            'days' => 14,
            'replace_placeholders' => true,
            'permission' => 0664,
        ],

        'commercejson-api' => [
            'driver' => 'daily',
            'path' => storage_path('logs/commercejson-api.log'),
            'level' => env('LOG_LEVEL', 'debug'),
            'days' => 14,
            'replace_placeholders' => true,
            'permission' => 0664,
        ],

    ],

];
