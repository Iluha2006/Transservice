<?php

declare(strict_types=1);

namespace App\Commands;

use App\Data\CallbackRequestData;

final readonly class CreateCallbackRequestCommand extends BaseCommand
{
    public function __construct(
        public CallbackRequestData $data,
    ) {
        parent::__construct(auth()->user());
    }
}
