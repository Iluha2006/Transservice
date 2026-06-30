<?php

declare(strict_types=1);

namespace App\Jobs;

use App\Data\ReconciliationRequestData;
use App\Mail\ReconciliationRequestMail;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendReconciliationNotification implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $timeout = 120;

    public function __construct(
        public ReconciliationRequestData $data,
    ) {
        $this->onQueue('default');
    }

    public function handle(): void
    {
        $email = config('company.accounting_email');

        if (empty($email)) {
            Log::channel('commands')->warning('Reconciliation request: accounting_email not configured');

            return;
        }

        Mail::to($email)->send(new ReconciliationRequestMail($this->data));
    }

    public function failed(\Throwable $exception): void
    {
        Log::channel('commands')->error('Reconciliation request failed', [
            'error' => $exception->getMessage(),
            'user_id' => $this->data->user_id,
            'counterparty_id' => $this->data->counterparty_id,
        ]);
    }
}
