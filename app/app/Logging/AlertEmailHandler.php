<?php

declare(strict_types=1);

namespace App\Logging;

use App\Mail\LogAlertMail;
use Illuminate\Support\Facades\Mail;
use Monolog\Handler\AbstractProcessingHandler;
use Monolog\Level;
use Monolog\LogRecord;
use Throwable;

/**
 * Monolog handler — sends email on ERROR / CRITICAL.
 *
 * Features:
 * - Only fires in production environment
 * - Deduplication: same error won't spam — one email per cooldown period
 * - Never throws — logging must never break the app
 * - Sends synchronously (no queue) so alerts arrive even when Horizon is down
 */
class AlertEmailHandler extends AbstractProcessingHandler
{
    /** In-memory dedup: md5(channel+level+message) => sent_at timestamp */
    private static array $sentAt = [];

    public function __construct(
        int|string|Level     $level = Level::Error,
        bool                 $bubble = true,
        private readonly int $cooldown = 900,
    )
    {
        parent::__construct($level, $bubble);
    }

    protected function write(LogRecord $record): void
    {
        if (!app()->isProduction()) {
            return;
        }

        $to = config('logging.alert_email');

        if (empty($to)) {
            return;
        }

        if ($this->isDuplicate($record)) {
            return;
        }

        try {
            Mail::to($to)->send(new LogAlertMail($record));
        } catch (Throwable) {
            // Silently fail — never let email issues break the application
        }
    }

    private function isDuplicate(LogRecord $record): bool
    {
        $hash = md5($record->channel . $record->level->value . $record->message);
        $now = time();

        if (isset(self::$sentAt[$hash]) && ($now - self::$sentAt[$hash]) < $this->cooldown) {
            return true;
        }

        self::$sentAt[$hash] = $now;

        return false;
    }
}
