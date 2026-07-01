<?php

declare(strict_types=1);

namespace App\Mail;

use App\Data\ProductRequestData;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ProductRequestMail extends Mailable
{
    use SerializesModels;

    public function __construct(
        public ProductRequestData $data,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            from: new Address(
                config('mail.from.address'),
                config('mail.from.name'),
            ),
            replyTo: [new Address($this->data->email)],
            subject: 'Запрос на товар: '.$this->data->product_name,
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.product-request',
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
