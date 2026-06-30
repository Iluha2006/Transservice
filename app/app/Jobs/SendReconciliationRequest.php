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
use Spatie\MailPreview\Http\Controllers\ShowMailController;
use Symfony\Component\Finder\SplFileInfo;

class SendReconciliationRequest implements ShouldQueue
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
            Log::warning('Reconciliation request: accounting_email not configured');

            return;
        }
        Mail::to($email)->send(new ReconciliationRequestMail($this->data));

        $previewUrl = $this->getLatestPreviewUrl();
        $message = 'Отправлен запрос на акт сверки';
        if ($previewUrl !== null) {
            $message .= ". Просмотреть письмо: {$previewUrl}";
        }

        Log::info($message, [
            'user_id' => $this->data->user_id,
            'counterparty_id' => $this->data->counterparty_id,
            'email' => $this->data->email,
            'date_from' => $this->data->date_from,
            'date_to' => $this->data->date_to,
            'preview_url' => $previewUrl,
        ]);
    }

    private function getLatestPreviewUrl(): ?string
    {
        $files = app('files')->files(config('mail-preview.storage_path'));

        if (empty($files)) {
            return null;
        }

        $latest = collect($files)
            ->filter(fn (SplFileInfo $file) => $file->getExtension() === 'html')
            ->sortByDesc(fn (SplFileInfo $file) => $file->getCTime())
            ->first();

        if ($latest === null) {
            return null;
        }

        /** @see ShowMailController — appends .{file_type} to the filename */
        $fileNameWithoutExtension = $latest->getBasename('.'.$latest->getExtension());

        return route('mail.preview', [
            'mail_preview_file_name' => $fileNameWithoutExtension,
            'file_type' => 'html',
        ]);
    }

    public function failed(\Throwable $exception): void
    {
        Log::error('Reconciliation request failed', [
            'error' => $exception->getMessage(),
            'user_id' => $this->data->user_id,
            'counterparty_id' => $this->data->counterparty_id,
        ]);
    }
}
