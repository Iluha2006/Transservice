<?php

declare(strict_types=1);

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class RegistrationRequestedMail extends Mailable
{
    use SerializesModels;

    public function __construct(
        public string $name,
        public string $email,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            to: [new Address($this->email, $this->name)],
            subject: 'Заявка на регистрацию принята',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.registration-requested',
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
