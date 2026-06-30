<?php

declare(strict_types=1);

namespace App\Mail;

use App\Data\ReconciliationRequestData;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class ReconciliationRequestMail extends Mailable
{
    public function __construct(
        public ReconciliationRequestData $data,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            from: new Address(
                config('mail.from.address'),
                config('mail.from.name'),
            ),
            replyTo: [new Address($this->data->email, $this->data->getUserFullName())],
            subject: 'Запрос на акт сверки — '.config('company.name'),
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.reconciliation-request',
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
