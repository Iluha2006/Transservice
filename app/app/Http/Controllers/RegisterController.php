<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Laravel\Fortify\Contracts\CreatesNewUsers;

class RegisterController extends Controller
{
    public function __construct(
        private readonly CreatesNewUsers $createNewUser,
    ) {}

    public function __invoke(Request $request): RedirectResponse
    {
        $this->createNewUser->create($request->all());

        return redirect()->back();
    }
}
