<?php

declare(strict_types=1);

namespace App\Jobs;

use App\Mail\CallbackNotificationMail;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendCallbackNotification implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $timeout = 120;

    public function __construct(
        public string $name,
        public string $phone,
        public ?string $comment = null,
    ) {
        $this->onQueue('default');
    }

    public function handle(): void
    {
        $email = config('company.sales_email');

        if (empty($email)) {
            Log::channel('commands')->warning('Callback notification: sales_email not configured');

            return;
        }

        Mail::to($email)->send(new CallbackNotificationMail(
            name: $this->name,
            phone: $this->phone,
            comment: $this->comment,
        ));
    }

    public function failed(\Throwable $exception): void
    {
        Log::channel('commands')->error('Callback notification failed', [
            'error' => $exception->getMessage(),
            'name' => $this->name,
            'phone' => $this->phone,
        ]);
    }
}
