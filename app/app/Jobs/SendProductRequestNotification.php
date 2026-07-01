<?php

declare(strict_types=1);

namespace App\Jobs;

use App\Data\ProductRequestData;
use App\Mail\ProductRequestMail;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendProductRequestNotification implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $timeout = 120;

    public function __construct(
        public ProductRequestData $data,
    ) {
        $this->onQueue('default');
    }

    public function handle(): void
    {
        $recipientEmail = config('company.sales_email');

        if (empty($recipientEmail)) {
            Log::channel('commands')->warning('Product request: sales_email not configured');

            return;
        }

        Mail::to($recipientEmail)->send(new ProductRequestMail($this->data));
    }

    public function failed(\Throwable $exception): void
    {
        Log::channel('commands')->error('Product request notification failed', [
            'error' => $exception->getMessage(),
            'product' => $this->data->product_name,
            'article' => $this->data->product_article,
        ]);
    }
}
