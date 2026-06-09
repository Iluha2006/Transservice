<?php

declare(strict_types=1);

namespace App\Jobs;

use App\Mail\NewRegistrationMail;
use App\Mail\RegistrationRequestedMail;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendRegistrationNotifications implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $timeout = 120;

    public function __construct(
        public User $user,
    ) {
        $this->onQueue('default');
    }

    public function handle(): void
    {
        $fullName = trim(implode(' ', array_filter([
            $this->user->name,
            $this->user->lastname,
            $this->user->patronymic,
        ])));

        Mail::send(new RegistrationRequestedMail(
            name: $fullName,
            email: $this->user->email,
        ));

        $supportEmail = config('company.support_email');

        if (! empty($supportEmail)) {
            Mail::send(new NewRegistrationMail(
                user: $this->user,
            ));
        } else {
            Log::channel('commands')->warning('New registration notification: support_email not configured');
        }
    }

    public function failed(\Throwable $exception): void
    {
        Log::channel('commands')->error('Registration notification failed', [
            'error' => $exception->getMessage(),
            'user_id' => $this->user->id,
            'user_email' => $this->user->email,
        ]);
    }
}
