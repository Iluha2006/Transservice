<?php

declare(strict_types=1);

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use Monolog\LogRecord;
use Throwable;

class LogAlertMail extends Mailable
{
    // Intentionally NOT queued — alert must arrive even if Horizon is down
    use SerializesModels;

    public readonly string $levelName;
    public readonly string $channel;
    public readonly string $message;
    public readonly string $appName;
    public readonly string $appUrl;
    public readonly string $appEnv;
    public readonly string $datetime;

    // Exception details
    public readonly ?string $exceptionClass;
    public readonly ?string $exceptionFile;
    public readonly ?int $exceptionLine;
    public readonly ?string $stackTrace;

    // Context extras
    public readonly ?string $requestUrl;
    public readonly ?string $requestMethod;
    public readonly ?string $requestIp;
    public readonly ?string $userId;

    public function __construct(LogRecord $record)
    {
        $this->levelName = $record->level->name;
        $this->channel = $record->channel;
        $this->message = $record->message;
        $this->appName = config('app.name', 'App');
        $this->appUrl = config('app.url', '');
        $this->appEnv = config('app.env', 'production');
        $this->datetime = $record->datetime->format('d.m.Y H:i:s');

        // Extract exception from context
        $exception = $record->context['exception'] ?? null;

        if ($exception instanceof Throwable) {
            $this->exceptionClass = get_class($exception);
            $this->exceptionFile = $exception->getFile();
            $this->exceptionLine = $exception->getLine();
            $this->stackTrace = $exception->getTraceAsString();
        } else {
            $this->exceptionClass = null;
            $this->exceptionFile = null;
            $this->exceptionLine = null;
            $this->stackTrace = null;
        }

        // Extract request info from extra (added by Monolog processors)
        $extra = $record->extra;
        $this->requestUrl = $extra['url'] ?? null;
        $this->requestMethod = $extra['http_method'] ?? null;
        $this->requestIp = $extra['ip'] ?? null;
        $this->userId = isset($extra['user_id']) ? (string)$extra['user_id'] : null;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            from: new Address(
                config('mail.from.address'),
                config('mail.from.name'),
            ),
            replyTo: [
                new Address(
                    config('mail.from.address'),
                    config('mail.from.name'),
                ),
            ],
            subject: "[{$this->levelName}] {$this->appName} — {$this->message}",
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.log-alert',
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
