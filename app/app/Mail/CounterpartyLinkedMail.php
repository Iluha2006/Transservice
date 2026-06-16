<?php

declare(strict_types=1);

namespace App\Mail;

use App\Models\User;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\URL;

class CounterpartyLinkedMail extends Mailable
{
    use SerializesModels;

    public string $setupUrl;

    public function __construct(
        public User $user,
    ) {
        $this->setupUrl = URL::temporarySignedRoute(
            'password.setup',
            now()->addHours(48),
            ['email' => $this->user->email],
        );
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            to: [new Address($this->user->email, $this->user->name)],
            subject: 'Аккаунт активирован — ТРАНССЕРВИС',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.counterparty-linked',
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
