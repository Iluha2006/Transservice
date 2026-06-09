<?php

declare(strict_types=1);

namespace App\Mail;

use App\Models\User;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewRegistrationMail extends Mailable
{
    use SerializesModels;

    public function __construct(
        public User $user,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            to: [new Address(
                config('company.support_email'),
                config('company.name'),
            )],
            subject: 'Новая заявка на регистрацию',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.new-registration',
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
