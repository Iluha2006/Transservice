<?php

declare(strict_types=1);

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class CallbackNotificationMail extends Mailable
{
    use SerializesModels;

    public function __construct(
        public string $name,
        public string $phone,
        public ?string $comment,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            from: new Address(
                config('mail.from.address'),
                config('mail.from.name'),
            ),
            replyTo: [new Address(config('mail.from.address'))],
            subject: 'Заявка на обратный звонок',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.callback-notification',
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
