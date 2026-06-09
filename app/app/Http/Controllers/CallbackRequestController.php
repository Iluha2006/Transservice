<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Commands\CreateCallbackRequestCommand;
use App\Data\CallbackRequestData;
use Illuminate\Bus\Dispatcher;
use Illuminate\Http\RedirectResponse;

class CallbackRequestController extends Controller
{
    public function __construct(
        private readonly Dispatcher $commandBus,
    ) {}

    public function __invoke(CallbackRequestData $data): RedirectResponse
    {
        $this->commandBus->dispatch(new CreateCallbackRequestCommand($data));

        return redirect()->back();
    }
}
