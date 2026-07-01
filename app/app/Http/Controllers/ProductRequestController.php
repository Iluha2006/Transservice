<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Commands\CreateProductRequestCommand;
use App\Data\ProductRequestData;
use Illuminate\Bus\Dispatcher;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ProductRequestController extends Controller
{
    public function __construct(
        private readonly Dispatcher $commandBus,
    ) {}

    public function __invoke(ProductRequestData $data, Request $request): RedirectResponse
    {
        $this->commandBus->dispatch(new CreateProductRequestCommand(
            data: $data,
            user: $request->user(),
        ));

        return redirect()->back();
    }
}
